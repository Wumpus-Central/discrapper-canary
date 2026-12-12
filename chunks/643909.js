!(function (e, t) {
    "use strict";
    function r(e, t) {
        var r = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var n = Object.getOwnPropertySymbols(e);
            (t &&
                (n = n.filter(function (t) {
                    return Object.getOwnPropertyDescriptor(e, t).enumerable;
                })),
                r.push.apply(r, n));
        }
        return r;
    }
    function n(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = null != arguments[t] ? arguments[t] : {};
            t % 2
                ? r(Object(n), !0).forEach(function (t) {
                      a(e, t, n[t]);
                  })
                : Object.getOwnPropertyDescriptors
                  ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
                  : r(Object(n)).forEach(function (t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
        }
        return e;
    }
    function i(e) {
        return (i =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (e) {
                      return typeof e;
                  }
                : function (e) {
                      return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype
                          ? "symbol"
                          : typeof e;
                  })(e);
    }
    function a(e, t, r) {
        return (
            t in e
                ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 })
                : (e[t] = r),
            e
        );
    }
    function o(e, t) {
        if (null == e) return {};
        var r,
            n,
            i = (function (e, t) {
                if (null == e) return {};
                var r,
                    n,
                    i = {},
                    a = Object.keys(e);
                for (n = 0; n < a.length; n++) ((r = a[n]), t.indexOf(r) >= 0 || (i[r] = e[r]));
                return i;
            })(e, t);
        if (Object.getOwnPropertySymbols) {
            var a = Object.getOwnPropertySymbols(e);
            for (n = 0; n < a.length; n++)
                ((r = a[n]), !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (i[r] = e[r]));
        }
        return i;
    }
    function s(e, t) {
        return (
            (function (e) {
                if (Array.isArray(e)) return e;
            })(e) ||
            (function (e, t) {
                var r,
                    n,
                    i = e && (("u" > typeof Symbol && e[Symbol.iterator]) || e["@@iterator"]);
                if (null != i) {
                    var a = [],
                        o = !0,
                        s = !1;
                    try {
                        for (
                            i = i.call(e);
                            !(o = (r = i.next()).done) && (a.push(r.value), !t || a.length !== t);
                            o = !0
                        );
                    } catch (e) {
                        ((s = !0), (n = e));
                    } finally {
                        try {
                            o || null == i.return || i.return();
                        } finally {
                            if (s) throw n;
                        }
                    }
                    return a;
                }
            })(e, t) ||
            (function (e, t) {
                if (e) {
                    if ("string" == typeof e) return l(e, t);
                    var r = Object.prototype.toString.call(e).slice(8, -1);
                    if (("Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r))
                        return Array.from(e);
                    if ("Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return l(e, t);
                }
            })(e, t) ||
            (function () {
                throw TypeError(
                    "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                );
            })()
        );
    }
    function l(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
        return n;
    }
    var u,
        c,
        d,
        f,
        h,
        p = { exports: {} };
    p.exports = (function () {
        if (h) return f;
        h = 1;
        var e = d ? c : ((d = 1), (c = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"));
        function t() {}
        function r() {}
        return (
            (r.resetWarningCache = t),
            (f = function () {
                function n(t, r, n, i, a, o) {
                    if (o !== e) {
                        var s = Error(
                            "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types",
                        );
                        throw ((s.name = "Invariant Violation"), s);
                    }
                }
                function i() {
                    return n;
                }
                n.isRequired = n;
                var a = {
                    array: n,
                    bool: n,
                    func: n,
                    number: n,
                    object: n,
                    string: n,
                    symbol: n,
                    any: n,
                    arrayOf: i,
                    element: n,
                    elementType: n,
                    instanceOf: i,
                    node: n,
                    objectOf: i,
                    oneOf: i,
                    oneOfType: i,
                    shape: i,
                    exact: i,
                    checkPropTypes: r,
                    resetWarningCache: t,
                };
                return ((a.PropTypes = a), a);
            })
        );
    })()();
    var m = (u = p.exports) && u.__esModule && Object.prototype.hasOwnProperty.call(u, "default") ? u.default : u,
        g = function (e, r, n) {
            var i = !!n,
                a = t.useRef(n);
            (t.useEffect(
                function () {
                    a.current = n;
                },
                [n],
            ),
                t.useEffect(
                    function () {
                        if (!i || !e) return function () {};
                        var t = function () {
                            a.current && a.current.apply(a, arguments);
                        };
                        return (
                            e.on(r, t),
                            function () {
                                e.off(r, t);
                            }
                        );
                    },
                    [i, r, e, a],
                ));
        },
        y = function (e) {
            var r = t.useRef(e);
            return (
                t.useEffect(
                    function () {
                        r.current = e;
                    },
                    [e],
                ),
                r.current
            );
        },
        v = function (e) {
            return null !== e && "object" === i(e);
        },
        b = "[object Object]",
        _ = function e(t, r) {
            if (!v(t) || !v(r)) return t === r;
            var n = Array.isArray(t);
            if (n !== Array.isArray(r)) return !1;
            var i = Object.prototype.toString.call(t) === b;
            if (i !== (Object.prototype.toString.call(r) === b)) return !1;
            if (!i && !n) return t === r;
            var a = Object.keys(t),
                o = Object.keys(r);
            if (a.length !== o.length) return !1;
            for (var s = {}, l = 0; l < a.length; l += 1) s[a[l]] = !0;
            for (var u = 0; u < o.length; u += 1) s[o[u]] = !0;
            var c = Object.keys(s);
            return (
                c.length === a.length &&
                c.every(function (n) {
                    return e(t[n], r[n]);
                })
            );
        },
        w = function (e, t, r) {
            return v(e)
                ? Object.keys(e).reduce(function (i, o) {
                      var s = !v(t) || !_(e[o], t[o]);
                      return r.includes(o)
                          ? (s &&
                                console.warn(
                                    "Unsupported prop change: options.".concat(o, " is not a mutable property."),
                                ),
                            i)
                          : s
                            ? n(n({}, i || {}), {}, a({}, o, e[o]))
                            : i;
                  }, null)
                : null;
        },
        E =
            "Invalid prop `stripe` supplied to `Elements`. We recommend using the `loadStripe` utility from `@stripe/stripe-js`. See https://stripe.com/docs/stripe-js/react#elements-props-stripe for details.",
        x = function (e) {
            var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : E;
            if (
                null === e ||
                (v(e) &&
                    "function" == typeof e.elements &&
                    "function" == typeof e.createToken &&
                    "function" == typeof e.createPaymentMethod &&
                    "function" == typeof e.confirmCardPayment)
            )
                return e;
            throw Error(t);
        },
        T = function (e) {
            var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : E;
            if (v(e) && "function" == typeof e.then)
                return {
                    tag: "async",
                    stripePromise: Promise.resolve(e).then(function (e) {
                        return x(e, t);
                    }),
                };
            var r = x(e, t);
            return null === r ? { tag: "empty" } : { tag: "sync", stripe: r };
        },
        C = function (e) {
            e &&
                e._registerWrapper &&
                e.registerAppInfo &&
                (e._registerWrapper({ name: "react-stripe-js", version: "3.7.0" }),
                e.registerAppInfo({
                    name: "react-stripe-js",
                    version: "3.7.0",
                    url: "https://stripe.com/docs/stripe-js/react",
                }));
        },
        P = t.createContext(null);
    P.displayName = "ElementsContext";
    var S = function (e, t) {
            if (!e)
                throw Error(
                    "Could not find Elements context; You need to wrap the part of your app that ".concat(
                        t,
                        " in an <Elements> provider.",
                    ),
                );
            return e;
        },
        k = function (e) {
            var r = e.stripe,
                n = e.options,
                i = e.children,
                a = t.useMemo(
                    function () {
                        return T(r);
                    },
                    [r],
                ),
                o = s(
                    t.useState(function () {
                        return {
                            stripe: "sync" === a.tag ? a.stripe : null,
                            elements: "sync" === a.tag ? a.stripe.elements(n) : null,
                        };
                    }),
                    2,
                ),
                l = o[0],
                u = o[1];
            t.useEffect(
                function () {
                    var e = !0,
                        t = function (e) {
                            u(function (t) {
                                return t.stripe ? t : { stripe: e, elements: e.elements(n) };
                            });
                        };
                    return (
                        "async" !== a.tag || l.stripe
                            ? "sync" !== a.tag || l.stripe || t(a.stripe)
                            : a.stripePromise.then(function (r) {
                                  r && e && t(r);
                              }),
                        function () {
                            e = !1;
                        }
                    );
                },
                [a, l, n],
            );
            var c = y(r);
            t.useEffect(
                function () {
                    null !== c &&
                        c !== r &&
                        console.warn(
                            "Unsupported prop change on Elements: You cannot change the `stripe` prop after setting it.",
                        );
                },
                [c, r],
            );
            var d = y(n);
            return (
                t.useEffect(
                    function () {
                        if (l.elements) {
                            var e = w(n, d, ["clientSecret", "fonts"]);
                            e && l.elements.update(e);
                        }
                    },
                    [n, d, l.elements],
                ),
                t.useEffect(
                    function () {
                        C(l.stripe);
                    },
                    [l.stripe],
                ),
                t.createElement(P.Provider, { value: l }, i)
            );
        };
    k.propTypes = { stripe: m.any, options: m.object };
    var A = function (e) {
            return S(t.useContext(P), e);
        },
        M = function (e) {
            return (0, e.children)(A("mounts <ElementsConsumer>"));
        };
    M.propTypes = { children: m.func.isRequired };
    var R = ["on", "session"],
        O = t.createContext(null);
    O.displayName = "CheckoutSdkContext";
    var I = function (e, t) {
            if (!e)
                throw Error(
                    "Could not find CheckoutProvider context; You need to wrap the part of your app that ".concat(
                        t,
                        " in an <CheckoutProvider> provider.",
                    ),
                );
            return e;
        },
        D = t.createContext(null);
    D.displayName = "CheckoutContext";
    var L = function (e, t) {
            if (!e) return null;
            (e.on, e.session);
            var r = o(e, R);
            return t ? Object.assign(t, r) : Object.assign(e.session(), r);
        },
        N = function (e) {
            var r = e.stripe,
                n = e.options,
                i = e.children,
                a = t.useMemo(
                    function () {
                        return T(
                            r,
                            "Invalid prop `stripe` supplied to `CheckoutProvider`. We recommend using the `loadStripe` utility from `@stripe/stripe-js`. See https://stripe.com/docs/stripe-js/react#elements-props-stripe for details.",
                        );
                    },
                    [r],
                ),
                o = s(t.useState(null), 2),
                l = o[0],
                u = o[1],
                c = s(
                    t.useState(function () {
                        return { stripe: "sync" === a.tag ? a.stripe : null, checkoutSdk: null };
                    }),
                    2,
                ),
                d = c[0],
                f = c[1],
                h = function (e, t) {
                    f(function (r) {
                        return r.stripe && r.checkoutSdk ? r : { stripe: e, checkoutSdk: t };
                    });
                },
                p = t.useRef(!1);
            t.useEffect(
                function () {
                    var e = !0;
                    return (
                        "async" !== a.tag || d.stripe
                            ? "sync" === a.tag &&
                              a.stripe &&
                              !p.current &&
                              ((p.current = !0),
                              a.stripe.initCheckout(n).then(function (e) {
                                  e && (h(a.stripe, e), e.on("change", u));
                              }))
                            : a.stripePromise.then(function (t) {
                                  t &&
                                      e &&
                                      !p.current &&
                                      ((p.current = !0),
                                      t.initCheckout(n).then(function (e) {
                                          e && (h(t, e), e.on("change", u));
                                      }));
                              }),
                        function () {
                            e = !1;
                        }
                    );
                },
                [a, d, n, u],
            );
            var m = y(r);
            t.useEffect(
                function () {
                    null !== m &&
                        m !== r &&
                        console.warn(
                            "Unsupported prop change on CheckoutProvider: You cannot change the `stripe` prop after setting it.",
                        );
                },
                [m, r],
            );
            var g = y(n),
                v = y(d.checkoutSdk);
            (t.useEffect(
                function () {
                    if (d.checkoutSdk) {
                        var e,
                            t,
                            r = null == g || null == (e = g.elementsOptions) ? void 0 : e.appearance,
                            i = null == n || null == (t = n.elementsOptions) ? void 0 : t.appearance,
                            a = !_(i, r),
                            o = !v && d.checkoutSdk;
                        i && (a || o) && d.checkoutSdk.changeAppearance(i);
                    }
                },
                [n, g, d.checkoutSdk, v],
            ),
                t.useEffect(
                    function () {
                        C(d.stripe);
                    },
                    [d.stripe],
                ));
            var b = t.useMemo(
                function () {
                    return L(d.checkoutSdk, l);
                },
                [d.checkoutSdk, l],
            );
            return d.checkoutSdk
                ? t.createElement(O.Provider, { value: d }, t.createElement(D.Provider, { value: b }, i))
                : null;
        };
    N.propTypes = {
        stripe: m.any,
        options: m.shape({ fetchClientSecret: m.func.isRequired, elementsOptions: m.object }).isRequired,
    };
    var F = function (e) {
            var r = t.useContext(O),
                n = t.useContext(P);
            if (r && n)
                throw Error(
                    "You cannot wrap the part of your app that ".concat(
                        e,
                        " in both <CheckoutProvider> and <Elements> providers.",
                    ),
                );
            return r ? I(r, e) : S(n, e);
        },
        j = ["mode"],
        V = function (e, r) {
            var n = "".concat(e.charAt(0).toUpperCase() + e.slice(1), "Element"),
                i = r
                    ? function (e) {
                          F("mounts <".concat(n, ">"));
                          var r = e.id,
                              i = e.className;
                          return t.createElement("div", { id: r, className: i });
                      }
                    : function (r) {
                          var i,
                              a = r.id,
                              l = r.className,
                              u = r.options,
                              c = void 0 === u ? {} : u,
                              d = r.onBlur,
                              f = r.onFocus,
                              h = r.onReady,
                              p = r.onChange,
                              m = r.onEscape,
                              v = r.onClick,
                              b = r.onLoadError,
                              _ = r.onLoaderStart,
                              E = r.onNetworksChange,
                              x = r.onConfirm,
                              T = r.onCancel,
                              C = r.onShippingAddressChange,
                              P = r.onShippingRateChange,
                              S = F("mounts <".concat(n, ">")),
                              k = "elements" in S ? S.elements : null,
                              A = "checkoutSdk" in S ? S.checkoutSdk : null,
                              M = s(t.useState(null), 2),
                              R = M[0],
                              O = M[1],
                              I = t.useRef(null),
                              D = t.useRef(null);
                          (g(R, "blur", d),
                              g(R, "focus", f),
                              g(R, "escape", m),
                              g(R, "click", v),
                              g(R, "loaderror", b),
                              g(R, "loaderstart", _),
                              g(R, "networkschange", E),
                              g(R, "confirm", x),
                              g(R, "cancel", T),
                              g(R, "shippingaddresschange", C),
                              g(R, "shippingratechange", P),
                              g(R, "change", p),
                              h &&
                                  (i =
                                      "expressCheckout" === e
                                          ? h
                                          : function () {
                                                h(R);
                                            }),
                              g(R, "ready", i),
                              t.useLayoutEffect(
                                  function () {
                                      if (null === I.current && null !== D.current && (k || A)) {
                                          var t = null;
                                          if (A)
                                              switch (e) {
                                                  case "payment":
                                                      t = A.createPaymentElement(c);
                                                      break;
                                                  case "address":
                                                      if ("mode" in c) {
                                                          var r = c.mode,
                                                              i = o(c, j);
                                                          if ("shipping" === r) t = A.createShippingAddressElement(i);
                                                          else if ("billing" === r)
                                                              t = A.createBillingAddressElement(i);
                                                          else
                                                              throw Error(
                                                                  "Invalid options.mode. mode must be 'billing' or 'shipping'.",
                                                              );
                                                      } else
                                                          throw Error(
                                                              "You must supply options.mode. mode must be 'billing' or 'shipping'.",
                                                          );
                                                      break;
                                                  case "expressCheckout":
                                                      t = A.createExpressCheckoutElement(c);
                                                      break;
                                                  case "currencySelector":
                                                      t = A.createCurrencySelectorElement();
                                                      break;
                                                  default:
                                                      throw Error(
                                                          "Invalid Element type ".concat(
                                                              n,
                                                              ". You must use either the <PaymentElement />, <AddressElement options={{mode: 'shipping'}} />, <AddressElement options={{mode: 'billing'}} />, or <ExpressCheckoutElement />.",
                                                          ),
                                                      );
                                              }
                                          else k && (t = k.create(e, c));
                                          ((I.current = t), O(t), t && t.mount(D.current));
                                      }
                                  },
                                  [k, A, c],
                              ));
                          var L = y(c);
                          return (
                              t.useEffect(
                                  function () {
                                      if (I.current) {
                                          var e = w(c, L, ["paymentRequest"]);
                                          e && "update" in I.current && I.current.update(e);
                                      }
                                  },
                                  [c, L],
                              ),
                              t.useLayoutEffect(function () {
                                  return function () {
                                      if (I.current && "function" == typeof I.current.destroy)
                                          try {
                                              (I.current.destroy(), (I.current = null));
                                          } catch (e) {}
                                  };
                              }, []),
                              t.createElement("div", { id: a, className: l, ref: D })
                          );
                      };
            return (
                (i.propTypes = {
                    id: m.string,
                    className: m.string,
                    onChange: m.func,
                    onBlur: m.func,
                    onFocus: m.func,
                    onReady: m.func,
                    onEscape: m.func,
                    onClick: m.func,
                    onLoadError: m.func,
                    onLoaderStart: m.func,
                    onNetworksChange: m.func,
                    onConfirm: m.func,
                    onCancel: m.func,
                    onShippingAddressChange: m.func,
                    onShippingRateChange: m.func,
                    options: m.object,
                }),
                (i.displayName = n),
                (i.__elementType = e),
                i
            );
        },
        B = "u" < typeof window,
        U = t.createContext(null);
    U.displayName = "EmbeddedCheckoutProviderContext";
    var $ = function () {
            var e = t.useContext(U);
            if (!e) throw Error("<EmbeddedCheckout> must be used within <EmbeddedCheckoutProvider>");
            return e;
        },
        W = B
            ? function (e) {
                  var r = e.id,
                      n = e.className;
                  return ($(), t.createElement("div", { id: r, className: n }));
              }
            : function (e) {
                  var r = e.id,
                      n = e.className,
                      i = $().embeddedCheckout,
                      a = t.useRef(!1),
                      o = t.useRef(null);
                  return (
                      t.useLayoutEffect(
                          function () {
                              return (
                                  !a.current && i && null !== o.current && (i.mount(o.current), (a.current = !0)),
                                  function () {
                                      if (a.current && i)
                                          try {
                                              (i.unmount(), (a.current = !1));
                                          } catch (e) {}
                                  }
                              );
                          },
                          [i],
                      ),
                      t.createElement("div", { ref: o, id: r, className: n })
                  );
              },
        H = V("auBankAccount", B),
        z = V("card", B),
        K = V("cardNumber", B),
        G = V("cardExpiry", B),
        Y = V("cardCvc", B),
        q = V("fpxBank", B),
        X = V("iban", B),
        J = V("idealBank", B),
        Z = V("p24Bank", B),
        Q = V("epsBank", B),
        ee = V("payment", B),
        et = V("expressCheckout", B),
        er = V("currencySelector", B),
        en = V("paymentRequestButton", B),
        ei = V("linkAuthentication", B),
        ea = V("address", B),
        eo = V("shippingAddress", B),
        es = V("paymentMethodMessaging", B),
        el = V("affirmMessage", B),
        eu = V("afterpayClearpayMessage", B);
    ((e.AddressElement = ea),
        (e.AffirmMessageElement = el),
        (e.AfterpayClearpayMessageElement = eu),
        (e.AuBankAccountElement = H),
        (e.CardCvcElement = Y),
        (e.CardElement = z),
        (e.CardExpiryElement = G),
        (e.CardNumberElement = K),
        (e.CheckoutProvider = N),
        (e.CurrencySelectorElement = er),
        (e.Elements = k),
        (e.ElementsConsumer = M),
        (e.EmbeddedCheckout = W),
        (e.EmbeddedCheckoutProvider = function (e) {
            var r = e.stripe,
                n = e.options,
                i = e.children,
                a = t.useMemo(
                    function () {
                        return T(
                            r,
                            "Invalid prop `stripe` supplied to `EmbeddedCheckoutProvider`. We recommend using the `loadStripe` utility from `@stripe/stripe-js`. See https://stripe.com/docs/stripe-js/react#elements-props-stripe for details.",
                        );
                    },
                    [r],
                ),
                o = t.useRef(null),
                l = t.useRef(null),
                u = s(t.useState({ embeddedCheckout: null }), 2),
                c = u[0],
                d = u[1];
            (t.useEffect(
                function () {
                    if (!l.current && !o.current) {
                        var e = function (e) {
                            l.current ||
                                o.current ||
                                ((l.current = e),
                                (o.current = l.current.initEmbeddedCheckout(n).then(function (e) {
                                    d({ embeddedCheckout: e });
                                })));
                        };
                        "async" === a.tag && !l.current && (n.clientSecret || n.fetchClientSecret)
                            ? a.stripePromise.then(function (t) {
                                  t && e(t);
                              })
                            : "sync" === a.tag && !l.current && (n.clientSecret || n.fetchClientSecret) && e(a.stripe);
                    }
                },
                [a, n, c, l],
            ),
                t.useEffect(
                    function () {
                        return function () {
                            c.embeddedCheckout
                                ? ((o.current = null), c.embeddedCheckout.destroy())
                                : o.current &&
                                  o.current.then(function () {
                                      ((o.current = null), c.embeddedCheckout && c.embeddedCheckout.destroy());
                                  });
                        };
                    },
                    [c.embeddedCheckout],
                ),
                t.useEffect(
                    function () {
                        C(l);
                    },
                    [l],
                ));
            var f = y(r);
            t.useEffect(
                function () {
                    null !== f &&
                        f !== r &&
                        console.warn(
                            "Unsupported prop change on EmbeddedCheckoutProvider: You cannot change the `stripe` prop after setting it.",
                        );
                },
                [f, r],
            );
            var h = y(n);
            return (
                t.useEffect(
                    function () {
                        if (null != h) {
                            if (null == n)
                                return void console.warn(
                                    "Unsupported prop change on EmbeddedCheckoutProvider: You cannot unset options after setting them.",
                                );
                            (void 0 === n.clientSecret &&
                                void 0 === n.fetchClientSecret &&
                                console.warn(
                                    "Invalid props passed to EmbeddedCheckoutProvider: You must provide one of either `options.fetchClientSecret` or `options.clientSecret`.",
                                ),
                                null != h.clientSecret &&
                                    n.clientSecret !== h.clientSecret &&
                                    console.warn(
                                        "Unsupported prop change on EmbeddedCheckoutProvider: You cannot change the client secret after setting it. Unmount and create a new instance of EmbeddedCheckoutProvider instead.",
                                    ),
                                null != h.fetchClientSecret &&
                                    n.fetchClientSecret !== h.fetchClientSecret &&
                                    console.warn(
                                        "Unsupported prop change on EmbeddedCheckoutProvider: You cannot change fetchClientSecret after setting it. Unmount and create a new instance of EmbeddedCheckoutProvider instead.",
                                    ),
                                null != h.onComplete &&
                                    n.onComplete !== h.onComplete &&
                                    console.warn(
                                        "Unsupported prop change on EmbeddedCheckoutProvider: You cannot change the onComplete option after setting it.",
                                    ),
                                null != h.onShippingDetailsChange &&
                                    n.onShippingDetailsChange !== h.onShippingDetailsChange &&
                                    console.warn(
                                        "Unsupported prop change on EmbeddedCheckoutProvider: You cannot change the onShippingDetailsChange option after setting it.",
                                    ),
                                null != h.onLineItemsChange &&
                                    n.onLineItemsChange !== h.onLineItemsChange &&
                                    console.warn(
                                        "Unsupported prop change on EmbeddedCheckoutProvider: You cannot change the onLineItemsChange option after setting it.",
                                    ));
                        }
                    },
                    [h, n],
                ),
                t.createElement(U.Provider, { value: c }, i)
            );
        }),
        (e.EpsBankElement = Q),
        (e.ExpressCheckoutElement = et),
        (e.FpxBankElement = q),
        (e.IbanElement = X),
        (e.IdealBankElement = J),
        (e.LinkAuthenticationElement = ei),
        (e.P24BankElement = Z),
        (e.PaymentElement = ee),
        (e.PaymentMethodMessagingElement = es),
        (e.PaymentRequestButtonElement = en),
        (e.ShippingAddressElement = eo),
        (e.useCheckout = function () {
            I(t.useContext(O), "calls useCheckout()");
            var e = t.useContext(D);
            if (!e)
                throw Error(
                    "Could not find Checkout Context; You need to wrap the part of your app that calls useCheckout() in an <CheckoutProvider> provider.",
                );
            return e;
        }),
        (e.useElements = function () {
            return A("calls useElements()").elements;
        }),
        (e.useStripe = function () {
            return F("calls useStripe()").stripe;
        }));
})(t, r(582128));
