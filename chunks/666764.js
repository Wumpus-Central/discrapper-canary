function n(e) {
    return e && "object" == typeof e && "default" in e ? e.default : e;
}
Object.defineProperty(t, "__esModule", { value: !0 });
var i = r(209801),
    a = r(675106),
    o = n(r(984101)),
    s = r(582128),
    l = n(r(420979)),
    u = n(r(501984)),
    c = n(r(973280)),
    d = n(r(269274)),
    f = r(472090),
    h = r(672722),
    p = r(727522),
    m = n(r(252446)),
    g = r(134539),
    y = n(r(901012)),
    v = n(r(394320)),
    b = r(505911),
    _ = r(865951),
    w = {
        default: { tension: 170, friction: 26 },
        gentle: { tension: 120, friction: 14 },
        wobbly: { tension: 180, friction: 12 },
        stiff: { tension: 210, friction: 20 },
        slow: { tension: 280, friction: 60 },
        molasses: { tension: 280, friction: 120 },
    },
    E = o(
        o({}, w.default),
        {},
        {
            mass: 1,
            damping: 1,
            easing: function (e) {
                return e;
            },
            clamp: !1,
        },
    ),
    x = function () {
        ((this.tension = void 0),
            (this.friction = void 0),
            (this.frequency = void 0),
            (this.damping = void 0),
            (this.mass = void 0),
            (this.velocity = 0),
            (this.restVelocity = void 0),
            (this.precision = void 0),
            (this.progress = void 0),
            (this.duration = void 0),
            (this.easing = void 0),
            (this.clamp = void 0),
            (this.bounce = void 0),
            (this.decay = void 0),
            (this.round = void 0),
            Object.assign(this, E));
    };
function T(e, t) {
    if (a.is.und(t.decay)) {
        var r = !a.is.und(t.tension) || !a.is.und(t.friction);
        ((!r && a.is.und(t.frequency) && a.is.und(t.damping) && a.is.und(t.mass)) ||
            ((e.duration = void 0), (e.decay = void 0)),
            r && (e.frequency = void 0));
    } else e.duration = void 0;
}
var C = [],
    P = function () {
        ((this.changed = !1),
            (this.values = C),
            (this.toValues = null),
            (this.fromValues = C),
            (this.to = void 0),
            (this.from = void 0),
            (this.config = new x()),
            (this.immediate = !1),
            (this.onStart = void 0),
            (this.onChange = void 0),
            (this.onRest = []));
    };
function S(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
}
var k = function (e, t) {
    return p.useMemoOne(e, t || [{}]);
};
function A(e) {
    for (var t = arguments.length, r = Array(t > 1 ? t - 1 : 0), n = 1; n < t; n++) r[n - 1] = arguments[n];
    return a.is.fun(e) ? e.apply(void 0, r) : e;
}
var M = function (e, t) {
        return !0 === e || !!(t && e && (a.is.fun(e) ? e(t) : a.toArray(e).includes(t)));
    },
    R = function (e, t, r) {
        return e && (a.is.fun(e) ? e(t, r) : a.is.arr(e) ? e[t] : o({}, e));
    },
    O = function (e, t) {
        return !0 === e.default ? e[t] : e.default ? e.default[t] : void 0;
    },
    I = function (e, t, r) {
        (void 0 === t && (t = []), void 0 === r && (r = {}));
        var n = D;
        e.default && !0 !== e.default && (n = Object.keys((e = e.default)));
        for (
            var i,
                o = (function (e) {
                    var t = 0;
                    if ("u" < typeof Symbol || null == e[Symbol.iterator]) {
                        if (
                            Array.isArray(e) ||
                            (e = (function (e) {
                                if (e) {
                                    if ("string" == typeof e) return S(e, void 0);
                                    var t = Object.prototype.toString.call(e).slice(8, -1);
                                    if (
                                        ("Object" === t && e.constructor && (t = e.constructor.name),
                                        "Map" === t || "Set" === t)
                                    )
                                        return Array.from(e);
                                    if ("Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))
                                        return S(e, void 0);
                                }
                            })(e))
                        )
                            return function () {
                                return t >= e.length ? { done: !0 } : { done: !1, value: e[t++] };
                            };
                        throw TypeError(
                            "Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                        );
                    }
                    return (t = e[Symbol.iterator]()).next.bind(t);
                })(n);
            !(i = o()).done;
        ) {
            var s = i.value,
                l = e[s];
            a.is.und(l) || t.includes(s) || (r[s] = l);
        }
        return r;
    },
    D = ["pause", "cancel", "config", "immediate", "onDelayEnd", "onProps", "onStart", "onChange", "onRest"],
    L = {
        config: 1,
        from: 1,
        to: 1,
        ref: 1,
        loop: 1,
        reset: 1,
        pause: 1,
        cancel: 1,
        reverse: 1,
        immediate: 1,
        default: 1,
        delay: 1,
        onDelayEnd: 1,
        onProps: 1,
        onStart: 1,
        onChange: 1,
        onRest: 1,
        onNoopRest: 1,
        items: 1,
        trail: 1,
        sort: 1,
        expires: 1,
        initial: 1,
        enter: 1,
        update: 1,
        leave: 1,
        children: 1,
        keys: 1,
        callId: 1,
        parentId: 1,
    };
function N(e) {
    var t = (function (e) {
        var t = {},
            r = 0;
        if (
            (a.each(e, function (e, n) {
                !L[n] && ((t[n] = e), r++);
            }),
            r)
        )
            return t;
    })(e);
    if (t) {
        var r = { to: t };
        return (
            a.each(e, function (e, n) {
                return n in t || (r[n] = e);
            }),
            r
        );
    }
    return o({}, e);
}
function F(e) {
    var t = a.getFluidConfig(e);
    return t
        ? F(t.get())
        : a.is.arr(e)
          ? e.map(F)
          : a.isAnimatedString(e)
            ? h.createStringInterpolator({ range: [0, 1], output: [e, e] })(1)
            : e;
}
function j(e, t) {
    var r = t.key,
        n = t.props,
        i = t.state,
        s = t.actions;
    return new Promise(function (t, l) {
        var u,
            c,
            d = !1,
            f = M(n.cancel, r);
        function h() {
            (i.resumeQueue.add(p), c.cancel(), (u = c.time - a.Globals.now()));
        }
        function p() {
            u > 0 ? (i.pauseQueue.add(h), (c = a.Globals.frameLoop.setTimeout(m, u))) : m();
        }
        function m() {
            (i.pauseQueue.delete(h), e <= (i.cancelId || 0) && (f = !0));
            try {
                s.start(o(o({}, n), {}, { callId: e, delay: u, cancel: f, pause: d }), t);
            } catch (e) {
                l(e);
            }
        }
        f
            ? m()
            : ((u = A(n.delay || 0, r)), (d = M(n.pause, r)) ? (i.resumeQueue.add(p), s.pause()) : (s.resume(), p()));
    });
}
var V = function (e, t) {
        return 1 == t.length
            ? t[0]
            : t.some(function (e) {
                    return e.cancelled;
                })
              ? $(e)
              : t.every(function (e) {
                      return e.noop;
                  })
                ? B(e)
                : U(
                      e,
                      t.every(function (e) {
                          return e.finished;
                      }),
                  );
    },
    B = function (e, t) {
        return (void 0 === t && (t = e.get()), { value: t, noop: !0, finished: !0, target: e });
    },
    U = function (e, t, r) {
        return (void 0 === r && (r = e.get()), { value: r, finished: t, target: e });
    },
    $ = function (e, t) {
        return (void 0 === t && (t = e.get()), { value: t, cancelled: !0, target: e });
    };
function W(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
}
function H(e, t, r, n) {
    return z.apply(this, arguments);
}
function z() {
    return (z = u(
        l.mark(function e(t, r, n, i) {
            var s, c, d, f, p;
            return l.wrap(function (e) {
                for (;;)
                    switch ((e.prev = e.next)) {
                        case 0:
                            if (!r.pause) {
                                e.next = 3;
                                break;
                            }
                            return (
                                (e.next = 3),
                                new Promise(function (e) {
                                    n.resumeQueue.add(e);
                                })
                            );
                        case 3:
                            if (
                                ((s = r.callId),
                                (c = r.parentId),
                                (d = r.onRest),
                                (f = n.asyncTo),
                                (p = n.promise),
                                !(!c && t === f && !r.reset))
                            ) {
                                e.next = 7;
                                break;
                            }
                            return e.abrupt("return", p);
                        case 7:
                            return e.abrupt(
                                "return",
                                (n.promise = u(
                                    l.mark(function e() {
                                        var m, g, y, v, b, _, w, E, x;
                                        return l.wrap(
                                            function (e) {
                                                for (;;)
                                                    switch ((e.prev = e.next)) {
                                                        case 0:
                                                            return (
                                                                (n.asyncId = s),
                                                                (n.asyncTo = t),
                                                                (m = I(r, ["onRest"])),
                                                                (v = new Promise(function (e, t) {
                                                                    return ((g = e), (y = t));
                                                                })),
                                                                (b = function (e) {
                                                                    return function () {
                                                                        var t = function (e) {
                                                                            throw (e instanceof G && y(e), e);
                                                                        };
                                                                        try {
                                                                            return e.apply(void 0, arguments).catch(t);
                                                                        } catch (e) {
                                                                            t(e);
                                                                        }
                                                                    };
                                                                }),
                                                                (_ = function (e) {
                                                                    var t =
                                                                        (s <= (n.cancelId || 0) && $(i)) ||
                                                                        (s !== n.asyncId && U(i, !1));
                                                                    if (t) throw ((e.result = t), e);
                                                                }),
                                                                (w = b(function (e, t) {
                                                                    var r = new G();
                                                                    _(r);
                                                                    var c = a.is.obj(e)
                                                                        ? o({}, e)
                                                                        : o(o({}, t), {}, { to: e });
                                                                    return (
                                                                        (c.parentId = s),
                                                                        a.each(m, function (e, t) {
                                                                            a.is.und(c[t]) && (c[t] = e);
                                                                        }),
                                                                        i.start(c).then(
                                                                            (function () {
                                                                                var e = u(
                                                                                    l.mark(function e(t) {
                                                                                        return l.wrap(function (e) {
                                                                                            for (;;)
                                                                                                switch (
                                                                                                    (e.prev = e.next)
                                                                                                ) {
                                                                                                    case 0:
                                                                                                        if (
                                                                                                            (_(r),
                                                                                                            !i.is(
                                                                                                                "PAUSED",
                                                                                                            ))
                                                                                                        ) {
                                                                                                            e.next = 4;
                                                                                                            break;
                                                                                                        }
                                                                                                        return (
                                                                                                            (e.next = 4),
                                                                                                            new Promise(
                                                                                                                function (
                                                                                                                    e,
                                                                                                                ) {
                                                                                                                    n.resumeQueue.add(
                                                                                                                        e,
                                                                                                                    );
                                                                                                                },
                                                                                                            )
                                                                                                        );
                                                                                                    case 4:
                                                                                                        return e.abrupt(
                                                                                                            "return",
                                                                                                            t,
                                                                                                        );
                                                                                                    case 5:
                                                                                                    case "end":
                                                                                                        return e.stop();
                                                                                                }
                                                                                        }, e);
                                                                                    }),
                                                                                );
                                                                                return function (t) {
                                                                                    return e.apply(this, arguments);
                                                                                };
                                                                            })(),
                                                                        )
                                                                    );
                                                                })),
                                                                (e.prev = 7),
                                                                a.is.arr(t)
                                                                    ? (x = (function () {
                                                                          var e = u(
                                                                              l.mark(function e(t) {
                                                                                  var r, n, i;
                                                                                  return l.wrap(function (e) {
                                                                                      for (;;)
                                                                                          switch ((e.prev = e.next)) {
                                                                                              case 0:
                                                                                                  r = (function (e) {
                                                                                                      var t = 0;
                                                                                                      if (
                                                                                                          "u" <
                                                                                                              typeof Symbol ||
                                                                                                          null ==
                                                                                                              e[
                                                                                                                  Symbol
                                                                                                                      .iterator
                                                                                                              ]
                                                                                                      ) {
                                                                                                          if (
                                                                                                              Array.isArray(
                                                                                                                  e,
                                                                                                              ) ||
                                                                                                              (e =
                                                                                                                  (function (
                                                                                                                      e,
                                                                                                                  ) {
                                                                                                                      if (
                                                                                                                          e
                                                                                                                      ) {
                                                                                                                          if (
                                                                                                                              "string" ==
                                                                                                                              typeof e
                                                                                                                          )
                                                                                                                              return W(
                                                                                                                                  e,
                                                                                                                                  void 0,
                                                                                                                              );
                                                                                                                          var t =
                                                                                                                              Object.prototype.toString
                                                                                                                                  .call(
                                                                                                                                      e,
                                                                                                                                  )
                                                                                                                                  .slice(
                                                                                                                                      8,
                                                                                                                                      -1,
                                                                                                                                  );
                                                                                                                          if (
                                                                                                                              ("Object" ===
                                                                                                                                  t &&
                                                                                                                                  e.constructor &&
                                                                                                                                  (t =
                                                                                                                                      e
                                                                                                                                          .constructor
                                                                                                                                          .name),
                                                                                                                              "Map" ===
                                                                                                                                  t ||
                                                                                                                                  "Set" ===
                                                                                                                                      t)
                                                                                                                          )
                                                                                                                              return Array.from(
                                                                                                                                  e,
                                                                                                                              );
                                                                                                                          if (
                                                                                                                              "Arguments" ===
                                                                                                                                  t ||
                                                                                                                              /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(
                                                                                                                                  t,
                                                                                                                              )
                                                                                                                          )
                                                                                                                              return W(
                                                                                                                                  e,
                                                                                                                                  void 0,
                                                                                                                              );
                                                                                                                      }
                                                                                                                  })(e))
                                                                                                          )
                                                                                                              return function () {
                                                                                                                  return t >=
                                                                                                                      e.length
                                                                                                                      ? {
                                                                                                                            done: !0,
                                                                                                                        }
                                                                                                                      : {
                                                                                                                            done: !1,
                                                                                                                            value: e[
                                                                                                                                t++
                                                                                                                            ],
                                                                                                                        };
                                                                                                              };
                                                                                                          throw TypeError(
                                                                                                              "Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                                                                                                          );
                                                                                                      }
                                                                                                      return (t =
                                                                                                          e[
                                                                                                              Symbol
                                                                                                                  .iterator
                                                                                                          ]()).next.bind(
                                                                                                          t,
                                                                                                      );
                                                                                                  })(t);
                                                                                              case 1:
                                                                                                  if ((n = r()).done) {
                                                                                                      e.next = 7;
                                                                                                      break;
                                                                                                  }
                                                                                                  return (
                                                                                                      (i = n.value),
                                                                                                      (e.next = 5),
                                                                                                      w(i)
                                                                                                  );
                                                                                              case 5:
                                                                                                  e.next = 1;
                                                                                                  break;
                                                                                              case 7:
                                                                                              case "end":
                                                                                                  return e.stop();
                                                                                          }
                                                                                  }, e);
                                                                              }),
                                                                          );
                                                                          return function (t) {
                                                                              return e.apply(this, arguments);
                                                                          };
                                                                      })()(t))
                                                                    : a.is.fun(t) &&
                                                                      (x = Promise.resolve(t(w, i.stop.bind(i)))),
                                                                (e.next = 11),
                                                                Promise.all([x.then(g), v])
                                                            );
                                                        case 11:
                                                            ((E = U(i, !0)), (e.next = 21));
                                                            break;
                                                        case 14:
                                                            if (
                                                                ((e.prev = 14),
                                                                (e.t0 = e.catch(7)),
                                                                !(e.t0 instanceof G))
                                                            ) {
                                                                e.next = 20;
                                                                break;
                                                            }
                                                            ((E = e.t0.result), (e.next = 21));
                                                            break;
                                                        case 20:
                                                            throw e.t0;
                                                        case 21:
                                                            return (
                                                                (e.prev = 21),
                                                                s == n.asyncId &&
                                                                    ((n.asyncId = c),
                                                                    (n.asyncTo = c ? f : void 0),
                                                                    (n.promise = c ? p : void 0)),
                                                                e.finish(21)
                                                            );
                                                        case 24:
                                                            return (
                                                                a.is.fun(d) &&
                                                                    h.batchedUpdates(function () {
                                                                        d(E);
                                                                    }),
                                                                e.abrupt("return", E)
                                                            );
                                                        case 26:
                                                        case "end":
                                                            return e.stop();
                                                    }
                                            },
                                            e,
                                            null,
                                            [[7, 14, 21, 24]],
                                        );
                                    }),
                                )()),
                            );
                        case 8:
                        case "end":
                            return e.stop();
                    }
            }, e);
        }),
    )).apply(this, arguments);
}
function K(e, t) {
    ((e.cancelId = t), (e.asyncId = e.asyncTo = e.promise = void 0));
}
var G = (function (e) {
        function t() {
            var t;
            return (
                ((t =
                    e.call(
                        this,
                        "An async animation has been interrupted. You see this error because you forgot to use `await` or `.catch(...)` on its returned promise.",
                    ) || this).result = void 0),
                t
            );
        }
        return (d(t, e), t);
    })(m(Error)),
    Y = function (e) {
        return e instanceof X;
    },
    q = 1,
    X = (function (e) {
        function t() {
            for (var t, r = arguments.length, n = Array(r), i = 0; i < r; i++) n[i] = arguments[i];
            return (
                ((t = e.call.apply(e, [this].concat(n)) || this).id = q++),
                (t.key = void 0),
                (t._priority = 0),
                (t._children = new Set()),
                t
            );
        }
        d(t, e);
        var r = t.prototype;
        return (
            (r.get = function () {
                var e = f.getAnimated(this);
                return e && e.getValue();
            }),
            (r.to = function () {
                for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                return h.to(this, t);
            }),
            (r.interpolate = function () {
                g.deprecateInterpolate();
                for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                return h.to(this, t);
            }),
            (r.addChild = function (e) {
                (this._children.size || this._attach(), this._children.add(e));
            }),
            (r.removeChild = function (e) {
                (this._children.delete(e), this._children.size || this._detach());
            }),
            (r.onParentChange = function (e) {
                var t = e.type;
                this.idle ? "start" == t && (this._reset(), this._start()) : "reset" == t && this._reset();
            }),
            (r._attach = function () {}),
            (r._detach = function () {}),
            (r._reset = function () {
                this._emit({ type: "reset", parent: this });
            }),
            (r._start = function () {
                this._emit({ type: "start", parent: this });
            }),
            (r._onChange = function (e, t) {
                (void 0 === t && (t = !1), this._emit({ type: "change", parent: this, value: e, idle: t }));
            }),
            (r._onPriorityChange = function (e) {
                (this.idle || h.frameLoop.start(this), this._emit({ type: "priority", parent: this, priority: e }));
            }),
            (r._emit = function (e) {
                a.each(Array.from(this._children), function (t) {
                    t.onParentChange(e);
                });
            }),
            c(t, [
                {
                    key: "priority",
                    get: function () {
                        return this._priority;
                    },
                    set: function (e) {
                        this._priority != e && ((this._priority = e), this._onPriorityChange(e));
                    },
                },
            ]),
            t
        );
    })(a.FluidValue),
    J = "CREATED",
    Z = "IDLE",
    Q = "ACTIVE",
    ee = "PAUSED",
    et = "DISPOSED",
    er = (function (e) {
        function t(t, r) {
            var n;
            if (
                (((n = e.call(this) || this).key = void 0),
                (n.animation = new P()),
                (n.queue = void 0),
                (n._phase = J),
                (n._state = { pauseQueue: new Set(), resumeQueue: new Set() }),
                (n._defaultProps = {}),
                (n._lastCallId = 0),
                (n._lastToId = 0),
                !a.is.und(t) || !a.is.und(r))
            ) {
                var i = a.is.obj(t) ? o({}, t) : o(o({}, r), {}, { from: t });
                ((i.default = !0), n.start(i));
            }
            return n;
        }
        d(t, e);
        var r,
            n = t.prototype;
        return (
            (n.advance = function (e) {
                var t = this,
                    r = !0,
                    n = !1,
                    i = this.animation,
                    o = i.config,
                    s = i.toValues,
                    l = f.getPayload(i.to);
                if (!l) {
                    var u = a.getFluidConfig(i.to);
                    u && (s = a.toArray(u.get()));
                }
                return (
                    i.values.forEach(function (u, c) {
                        if (!u.done) {
                            var d = l ? l[c].lastPosition : s[c],
                                f = i.immediate,
                                h = d;
                            if (!f) {
                                if (((h = u.lastPosition), o.tension <= 0)) {
                                    u.done = !0;
                                    return;
                                }
                                var p = (u.elapsedTime += e),
                                    m = i.fromValues[c],
                                    g =
                                        null != u.v0
                                            ? u.v0
                                            : (u.v0 = a.is.arr(o.velocity) ? o.velocity[c] : o.velocity);
                                if (a.is.und(o.duration))
                                    if (o.decay) {
                                        var y = !0 === o.decay ? 0.998 : o.decay,
                                            v = Math.exp(-(1 - y) * p);
                                        ((h = m + (g / (1 - y)) * (1 - v)),
                                            (f = 0.1 > Math.abs(u.lastPosition - h)),
                                            (b = g * v));
                                    } else
                                        for (
                                            var b = null == u.lastVelocity ? g : u.lastVelocity,
                                                _ =
                                                    o.precision ||
                                                    (m == d ? 0.005 : Math.min(1, 0.001 * Math.abs(d - m))),
                                                w = o.restVelocity || _ / 10,
                                                E = o.clamp ? 0 : o.bounce,
                                                x = !a.is.und(E),
                                                T = m == d ? u.v0 > 0 : m < d,
                                                C = !1,
                                                P = Math.ceil(e / 1),
                                                S = 0;
                                            S < P && !(!(Math.abs(b) > w) && (f = Math.abs(d - h) <= _));
                                            ++S
                                        ) {
                                            x && (h == d || h > d == T) && ((b = -b * E), (h = d));
                                            var k =
                                                (-(1e-6 * o.tension) * (h - d) + -(0.001 * o.friction) * b) / o.mass;
                                            ((b += +k), (h += +b));
                                        }
                                else {
                                    var A = o.progress || 0;
                                    (o.duration <= 0 ? (A = 1) : (A += (1 - A) * Math.min(1, p / o.duration)),
                                        (b = ((h = m + o.easing(A) * (d - m)) - u.lastPosition) / e),
                                        (f = 1 == A));
                                }
                                ((u.lastVelocity = b),
                                    Number.isNaN(h) && (console.warn("Got NaN while animating:", t), (f = !0)));
                            }
                            (l && !l[c].done && (f = !1),
                                f ? (u.done = !0) : (r = !1),
                                u.setValue(h, o.round) && (n = !0));
                        }
                    }),
                    r ? this.finish() : n && this._onChange(this.get()),
                    r
                );
            }),
            (n.is = function (e) {
                return this._phase == e;
            }),
            (n.set = function (e) {
                var t = this;
                return (
                    h.batchedUpdates(function () {
                        if ((t._focus(e), t._set(e) && !t.is(Q))) return t._onChange(t.get(), !0);
                        t._stop();
                    }),
                    this
                );
            }),
            (n.pause = function () {
                (en(this, "pause"),
                    this.is(ee) ||
                        ((this._phase = ee),
                        a.flush(this._state.pauseQueue, function (e) {
                            return e();
                        })));
            }),
            (n.resume = function () {
                (en(this, "resume"),
                    this.is(ee) &&
                        (this._start(),
                        a.flush(this._state.resumeQueue, function (e) {
                            return e();
                        })));
            }),
            (n.finish = function (e) {
                var t = this;
                if ((this.resume(), this.is(Q))) {
                    var r = this.animation;
                    (!r.config.decay && a.is.und(e) && (e = r.to),
                        a.is.und(e) || this._set(e),
                        h.batchedUpdates(function () {
                            (!r.changed && ((r.changed = !0), r.onStart && r.onStart(t)), t._stop());
                        }));
                }
                return this;
            }),
            (n.update = function (e) {
                return (en(this, "update"), (this.queue || (this.queue = [])).push(e), this);
            }),
            (r = u(
                l.mark(function e(t, r) {
                    var n,
                        i,
                        s = this;
                    return l.wrap(
                        function (e) {
                            for (;;)
                                switch ((e.prev = e.next)) {
                                    case 0:
                                        return (
                                            en(this, "start"),
                                            a.is.und(t)
                                                ? ((n = this.queue || []), (this.queue = []))
                                                : (n = [a.is.obj(t) ? t : o(o({}, r), {}, { to: t })]),
                                            (e.next = 4),
                                            Promise.all(
                                                n.map(function (e) {
                                                    return s._update(e);
                                                }),
                                            )
                                        );
                                    case 4:
                                        return ((i = e.sent), e.abrupt("return", V(this, i)));
                                    case 6:
                                    case "end":
                                        return e.stop();
                                }
                        },
                        e,
                        this,
                    );
                }),
            )),
            (n.start = function (e, t) {
                return r.apply(this, arguments);
            }),
            (n.stop = function (e) {
                var t = this;
                return (
                    this.is(et) ||
                        (K(this._state, this._lastCallId),
                        this._focus(this.get()),
                        h.batchedUpdates(function () {
                            return t._stop(e);
                        })),
                    this
                );
            }),
            (n.reset = function () {
                this._update({ reset: !0 });
            }),
            (n.dispose = function () {
                this.is(et) || (this.animation && (this.animation.onRest = []), this.stop(), (this._phase = et));
            }),
            (n.onParentChange = function (t) {
                (e.prototype.onParentChange.call(this, t),
                    "change" == t.type
                        ? !this.is(Q) && (this._reset(), this.is(ee) || this._start())
                        : "priority" == t.type && (this.priority = t.priority + 1));
            }),
            (n._prepareNode = function (e) {
                var t = e.to,
                    r = e.from,
                    n = e.reverse,
                    i = this.key || "",
                    o = {
                        to: (t = !a.is.obj(t) || a.getFluidConfig(t) ? t : t[i]),
                        from: (r = !a.is.obj(r) || a.getFluidConfig(r) ? r : r[i]),
                    };
                if (this.is(J)) {
                    if (n) {
                        var s = [r, t];
                        ((t = s[0]), (r = s[1]));
                    }
                    r = a.getFluidValue(r);
                    var l = this._updateNode(a.is.und(r) ? a.getFluidValue(t) : r);
                    l && !a.is.und(r) && l.setValue(r);
                }
                return o;
            }),
            (n._updateNode = function (e) {
                var t = f.getAnimated(this);
                if (!a.is.und(e)) {
                    var r = this._getNodeType(e);
                    (t && t.constructor === r) || f.setAnimated(this, (t = r.create(e)));
                }
                return t;
            }),
            (n._getNodeType = function (e) {
                var t = f.getAnimated(e);
                return t
                    ? t.constructor
                    : a.is.arr(e)
                      ? f.AnimatedArray
                      : a.isAnimatedString(e)
                        ? f.AnimatedString
                        : f.AnimatedValue;
            }),
            (n._update = function (e, t) {
                var r = this,
                    n = this._defaultProps,
                    i = function (t) {
                        var r = O(e, t);
                        (a.is.und(r) || (n[t] = r), n[t] && (e[t] = n[t]));
                    };
                (i("cancel"), i("pause"));
                var o = this._prepareNode(e);
                return j(++this._lastCallId, {
                    key: this.key,
                    props: e,
                    state: this._state,
                    actions: {
                        pause: this.pause.bind(this),
                        resume: this.resume.bind(this),
                        start: this._merge.bind(this, o),
                    },
                }).then(function (n) {
                    if (e.loop && n.finished && !(t && n.noop)) {
                        var i = eo(e);
                        if (i) return r._update(i, !0);
                    }
                    return n;
                });
            }),
            (n._merge = function (e, t, r) {
                if (t.cancel) return (this.stop(!0), r($(this)));
                var n = this.key,
                    i = this.animation,
                    s = this._defaultProps,
                    l = !a.is.und(e.to),
                    u = !a.is.und(e.from);
                if (l || u)
                    if (!(t.callId > this._lastToId)) return r($(this));
                    else this._lastToId = t.callId;
                var c = function (e) {
                        return a.is.und(t[e]) ? s[e] : t[e];
                    },
                    d = ei(c("onDelayEnd"), n);
                (d && d(t, this), t.default && I(t, ["pause", "cancel"], s));
                var p = i.to,
                    m = i.from,
                    g = e.to,
                    y = void 0 === g ? p : g,
                    v = e.from,
                    b = void 0 === v ? m : v;
                if ((u && !l && (y = b), t.reverse)) {
                    var _ = [b, y];
                    ((y = _[0]), (b = _[1]));
                }
                var w = !a.isEqual(b, m);
                w && (i.from = b);
                var x = !a.isEqual(y, p);
                x && this._focus(y);
                var C = a.getFluidConfig(y),
                    P = a.getFluidConfig(b);
                P && (b = P.get());
                var S = a.is.arr(t.to) || a.is.fun(t.to),
                    k = i.config,
                    R = k.decay,
                    O = k.velocity;
                t.config &&
                    !S &&
                    (function (e, t, r) {
                        for (var n in (r && (T((r = o({}, r)), t), (t = o(o({}, r), t))),
                        T(e, t),
                        Object.assign(e, t),
                        E))
                            null == e[n] && (e[n] = E[n]);
                        var i = e.mass,
                            s = e.frequency,
                            l = e.damping;
                        a.is.und(s) ||
                            (s < 0.01 && (s = 0.01),
                            l < 0 && (l = 0),
                            (e.tension = Math.pow((2 * Math.PI) / s, 2) * i),
                            (e.friction = (4 * Math.PI * l * i) / s));
                    })(k, A(t.config, n), t.config !== s.config ? A(s.config, n) : void 0);
                var D = f.getAnimated(this);
                if (!D || a.is.und(y)) return r(U(this, !0));
                var L = a.is.und(t.reset) ? u && !t.default : !a.is.und(b) && M(t.reset, n),
                    N = L ? b : this.get(),
                    j = F(y),
                    V = a.is.num(j) || a.is.arr(j) || a.isAnimatedString(j),
                    W = !S && (!V || M(s.immediate || t.immediate, n));
                if (x)
                    if (W) D = this._updateNode(j);
                    else {
                        var z = this._getNodeType(y);
                        if (z !== D.constructor)
                            throw Error(
                                "Cannot animate between " +
                                    D.constructor.name +
                                    " and " +
                                    z.name +
                                    ', as the "to" prop suggests',
                            );
                    }
                var K = D.constructor,
                    G = !!C,
                    Y = !1;
                if (!G) {
                    var q = L || (this.is(J) && w);
                    ((x || q) && (G = !(Y = a.isEqual(F(N), j))),
                        (a.isEqual(k.decay, R) && a.isEqual(k.velocity, O)) || (G = !0));
                }
                if ((Y && this.is(Q) && (i.changed && !L ? (G = !0) : G || this._stop()), !S)) {
                    ((G || a.getFluidConfig(p)) &&
                        ((i.values = D.getPayload()),
                        (i.toValues = C ? null : K == f.AnimatedString ? [1] : a.toArray(j))),
                        (i.immediate = W),
                        (i.onStart = ei(c("onStart"), n)),
                        (i.onChange = ei(c("onChange"), n)));
                    var X = i.onRest,
                        ee = L && !t.onRest ? X[0] || a.noop : ea(ei(c("onRest"), n), this);
                    if (G) {
                        i.onRest = [ee, ea(r, this)];
                        var et = +!L;
                        et < X.length &&
                            h.batchedUpdates(function () {
                                for (; et < X.length; et++) X[et]();
                            });
                    } else (L || t.onRest) && (i.onRest[0] = ee);
                }
                var er = ei(c("onProps"), n);
                if ((er && er(t, this), L && D.setValue(N), S)) r(H(t.to, t, this._state, this));
                else if (G) (L && (this._phase = Z), this._reset(), this._start());
                else if (this.is(Q) && !x) i.onRest.push(ea(r, this));
                else {
                    let e = B(this, N),
                        t = ei(c("onNoopRest"), n);
                    (null != t && t(e), r(e));
                }
            }),
            (n._focus = function (e) {
                var t = this.animation;
                if (e !== t.to) {
                    var r = a.getFluidConfig(t.to);
                    (r && r.removeChild(this), (t.to = e));
                    var n = 0;
                    ((r = a.getFluidConfig(e)) && (r.addChild(this), Y(e) && (n = (e.priority || 0) + 1)),
                        (this.priority = n));
                }
            }),
            (n._set = function (e) {
                var t = a.getFluidConfig(e);
                t && (e = t.get());
                var r = f.getAnimated(this),
                    n = r && r.getValue();
                return (r ? r.setValue(e) : this._updateNode(e), !a.isEqual(e, n));
            }),
            (n._onChange = function (t, r) {
                void 0 === r && (r = !1);
                var n = this.animation;
                (n.changed || r || ((n.changed = !0), n.onStart && n.onStart(this)),
                    n.onChange && n.onChange(t, this),
                    e.prototype._onChange.call(this, t, r));
            }),
            (n._reset = function () {
                var t = this.animation;
                (f.getAnimated(this).reset(t.to),
                    this.is(Q) || (t.changed = !1),
                    t.immediate ||
                        (t.fromValues = t.values.map(function (e) {
                            return e.lastPosition;
                        })),
                    e.prototype._reset.call(this));
            }),
            (n._start = function () {
                this.is(Q) ||
                    ((this._phase = Q),
                    e.prototype._start.call(this),
                    h.skipAnimation ? this.finish() : h.frameLoop.start(this));
            }),
            (n._stop = function (e) {
                if ((this.resume(), this.is(Q))) {
                    ((this._phase = Z), this._onChange(this.get(), !0));
                    var t = this.animation;
                    a.each(t.values, function (e) {
                        e.done = !0;
                    });
                    var r = t.onRest;
                    r.length &&
                        ((t.onRest = [t.toValues ? a.noop : r[0]]),
                        t.changed || (r[0] = a.noop),
                        a.each(r, function (t) {
                            return t(e);
                        }));
                }
            }),
            c(t, [
                {
                    key: "idle",
                    get: function () {
                        return !this.is(Q) && !this._state.asyncTo;
                    },
                },
                {
                    key: "goal",
                    get: function () {
                        return a.getFluidValue(this.animation.to);
                    },
                },
                {
                    key: "velocity",
                    get: function () {
                        var e = f.getAnimated(this);
                        return e instanceof f.AnimatedValue
                            ? e.lastVelocity || 0
                            : e.getPayload().map(function (e) {
                                  return e.lastVelocity || 0;
                              });
                    },
                },
            ]),
            t
        );
    })(X);
function en(e, t) {
    if (e.is(et)) throw Error('Cannot call "' + t + '" of disposed "' + e.constructor.name + '" object');
}
function ei(e, t) {
    return a.is.fun(e) ? e : t && e ? e[t] : void 0;
}
var ea = function (e, t) {
    var r = t.animation.to;
    return e
        ? function (n) {
              if (n) e($(t));
              else {
                  var i = F(r),
                      o = F(t.get());
                  e(U(t, a.isEqual(o, i)));
              }
          }
        : a.noop;
};
function eo(e, t, r) {
    (void 0 === t && (t = e.loop), void 0 === r && (r = e.to));
    var n = A(t);
    if (n) {
        var i = !0 !== n && N(n),
            s = (i || e).reverse,
            l = !i || i.reset;
        return es(
            o(
                o({}, e),
                {},
                {
                    loop: t,
                    default: !1,
                    to: !s || a.is.arr(r) || a.is.fun(r) ? r : void 0,
                    from: l ? e.from : void 0,
                    reset: l,
                },
                i,
            ),
        );
    }
}
function es(e) {
    var t = (e = N(e)),
        r = t.to,
        n = t.from,
        i = new Set();
    return (
        n ? el(n, i) : delete e.from,
        a.is.obj(r) ? el(r, i) : r || delete e.to,
        (e.keys = i.size ? Array.from(i) : null),
        e
    );
}
function el(e, t) {
    a.each(e, function (e, r) {
        return null != e && t.add(r);
    });
}
var eu = ["onStart", "onChange", "onRest"],
    ec = 1,
    ed = (function () {
        function e(e, t) {
            ((this.id = ec++),
                (this.springs = {}),
                (this.queue = []),
                (this._flush = void 0),
                (this._initialProps = void 0),
                (this._phase = J),
                (this._lastAsyncId = 0),
                (this._active = new Set()),
                (this._state = { pauseQueue: new Set(), resumeQueue: new Set() }),
                (this._events = { onStart: new Set(), onChange: new Set(), onRest: new Map() }),
                (this._onFrame = this._onFrame.bind(this)),
                t && (this._flush = t),
                e && this.start(e));
        }
        var t = e.prototype;
        return (
            (t.is = function (e) {
                return this._phase == e;
            }),
            (t.get = function () {
                var e = {};
                return (
                    this.each(function (t, r) {
                        return (e[r] = t.get());
                    }),
                    e
                );
            }),
            (t.update = function (e) {
                return (e && this.queue.push(es(e)), this);
            }),
            (t.start = function (e) {
                var t = e ? a.toArray(e).map(es) : this.queue;
                return (e || (this.queue = []), this._flush) ? this._flush(this, t) : (ey(this, t), ef(this, t));
            }),
            (t.stop = function (e) {
                if (a.is.und(e))
                    (this.each(function (e) {
                        return e.stop();
                    }),
                        K(this._state, this._lastAsyncId));
                else {
                    var t = this.springs;
                    a.each(a.toArray(e), function (e) {
                        return t[e].stop();
                    });
                }
                return this;
            }),
            (t.pause = function (e) {
                if (a.is.und(e))
                    this.each(function (e) {
                        return e.pause();
                    });
                else {
                    var t = this.springs;
                    a.each(a.toArray(e), function (e) {
                        return t[e].pause();
                    });
                }
                return this;
            }),
            (t.resume = function (e) {
                if (a.is.und(e))
                    this.each(function (e) {
                        return e.resume();
                    });
                else {
                    var t = this.springs;
                    a.each(a.toArray(e), function (e) {
                        return t[e].resume();
                    });
                }
                return this;
            }),
            (t.reset = function () {
                return (
                    this.each(function (e) {
                        return e.reset();
                    }),
                    this
                );
            }),
            (t.each = function (e) {
                a.each(this.springs, e);
            }),
            (t.dispose = function () {
                ((this._state.asyncTo = void 0),
                    this.each(function (e) {
                        return e.dispose();
                    }),
                    (this.springs = {}));
            }),
            (t._onFrame = function () {
                var e = this,
                    t = this._events,
                    r = t.onStart,
                    n = t.onChange,
                    i = t.onRest,
                    o = this._active.size > 0;
                o &&
                    this._phase != Q &&
                    ((this._phase = Q),
                    a.flush(r, function (t) {
                        return t(e);
                    }));
                var s = (n.size || (!o && i.size)) && this.get();
                (a.flush(n, function (e) {
                    return e(s);
                }),
                    o ||
                        ((this._phase = Z),
                        a.flush(i, function (e) {
                            var t = e[0],
                                r = e[1];
                            ((r.value = s), t(r));
                        })));
            }),
            (t.onParentChange = function (e) {
                "change" == e.type &&
                    (this._active[e.idle ? "delete" : "add"](e.parent), h.frameLoop.onFrame(this._onFrame));
            }),
            c(e, [
                {
                    key: "idle",
                    get: function () {
                        return (
                            !this._state.asyncTo &&
                            Object.values(this.springs).every(function (e) {
                                return e.idle;
                            })
                        );
                    },
                },
            ]),
            e
        );
    })();
function ef(e, t) {
    return Promise.all(
        t.map(function (t) {
            return (function e(t, r, n) {
                var i = r.to,
                    o = r.loop,
                    s = r.onRest;
                o && (r.loop = !1);
                var l = a.is.arr(i) || a.is.fun(i) ? i : void 0;
                l
                    ? ((r.to = void 0), (r.onRest = void 0))
                    : a.each(eu, function (e) {
                          var n = r[e];
                          if (a.is.fun(n)) {
                              var i = t._events[e];
                              i instanceof Set
                                  ? (r[e] = function () {
                                        return i.add(n);
                                    })
                                  : (r[e] = function (e) {
                                        var t = e.finished,
                                            r = e.cancelled,
                                            a = i.get(n);
                                        a
                                            ? (t || (a.finished = !1), r && (a.cancelled = !0))
                                            : i.set(n, { value: null, finished: t, cancelled: r });
                                    });
                          }
                      });
                var u = (r.keys || Object.keys(t.springs)).map(function (e) {
                        return t.springs[e].start(r);
                    }),
                    c = t._state;
                return (
                    l
                        ? u.push(
                              j(++t._lastAsyncId, {
                                  props: r,
                                  state: c,
                                  actions: {
                                      pause: a.noop,
                                      resume: a.noop,
                                      start: function (e, r) {
                                          if (((e.onRest = s), e.cancel)) a.is.und(O(e, "cancel")) || K(c, e.callId);
                                          else r(H(l, e, c, t));
                                      },
                                  },
                              }),
                          )
                        : r.keys || !0 !== r.cancel || K(c, t._lastAsyncId),
                    Promise.all(u).then(function (a) {
                        var s = V(t, a);
                        if (o && s.finished && !(n && s.noop)) {
                            var l = eo(r, o, i);
                            if (l) return (ey(t, [l]), e(t, l, !0));
                        }
                        return s;
                    })
                );
            })(e, t);
        }),
    ).then(function (t) {
        return V(e, t);
    });
}
function eh(e, t) {
    var r = o({}, e.springs);
    return (
        t &&
            a.each(a.toArray(t), function (e) {
                (a.is.und(e.keys) && (e = es(e)),
                    a.is.obj(e.to) || (e = o(o({}, e), {}, { to: void 0 })),
                    eg(r, e, function (e) {
                        return em(e);
                    }));
            }),
        r
    );
}
function ep(e, t) {
    a.each(t, function (t, r) {
        e.springs[r] || ((e.springs[r] = t), t.addChild(e));
    });
}
function em(e, t) {
    var r = new er();
    return ((r.key = e), t && r.addChild(t), r);
}
function eg(e, t, r) {
    t.keys &&
        a.each(t.keys, function (n) {
            (e[n] || (e[n] = r(n)))._prepareNode(t);
        });
}
function ey(e, t) {
    a.each(t, function (t) {
        eg(e.springs, t, function (t) {
            return em(t, e);
        });
    });
}
var ev = s.createContext({}),
    eb = function (e) {
        var t = e.children,
            r = y(e, ["children"]),
            n = s.useContext(ev);
        r = k(
            function () {
                return o(o({}, n), r);
            },
            [n, r.pause, r.cancel, r.immediate, r.config],
        );
        var i = ev.Provider;
        return s.createElement(i, { value: r }, t);
    };
((eb.Provider = ev.Provider), (eb.Consumer = ev.Consumer));
var e_ = function () {
        return s.useContext(ev);
    },
    ew = {
        create: function (e) {
            return {
                get controllers() {
                    return e();
                },
                update: function (t) {
                    return (
                        a.each(e(), function (e, r) {
                            e.update(R(t, r, e));
                        }),
                        this
                    );
                },
                start: function (t) {
                    return u(
                        l.mark(function r() {
                            var n;
                            return l.wrap(function (r) {
                                for (;;)
                                    switch ((r.prev = r.next)) {
                                        case 0:
                                            return (
                                                (r.next = 2),
                                                Promise.all(
                                                    e().map(function (e, r) {
                                                        var n = R(t, r, e);
                                                        return e.start(n);
                                                    }),
                                                )
                                            );
                                        case 2:
                                            return (
                                                (n = r.sent),
                                                r.abrupt("return", {
                                                    value: n.map(function (e) {
                                                        return e.value;
                                                    }),
                                                    finished: n.every(function (e) {
                                                        return e.finished;
                                                    }),
                                                })
                                            );
                                        case 4:
                                        case "end":
                                            return r.stop();
                                    }
                            }, r);
                        }),
                    )();
                },
                stop: function (t) {
                    return a.each(e(), function (e) {
                        return e.stop(t);
                    });
                },
                pause: function (t) {
                    return a.each(e(), function (e) {
                        return e.pause(t);
                    });
                },
                resume: function (t) {
                    return a.each(e(), function (e) {
                        return e.resume(t);
                    });
                },
            };
        },
    };
function eE(e, t, r) {
    var n = a.is.fun(t) && t;
    n && !r && (r = []);
    var l = s.useRef(0),
        u = a.useForceUpdate(),
        c = s.useState(function () {
            return {
                ctrls: [],
                queue: [],
                flush: function (e, t) {
                    var r = eh(e, t);
                    return !(l.current > 0) ||
                        c.queue.length ||
                        Object.keys(r).some(function (t) {
                            return !e.springs[t];
                        })
                        ? new Promise(function (n) {
                              (ep(e, r),
                                  c.queue.push(function () {
                                      n(ef(e, t));
                                  }),
                                  u());
                          })
                        : ef(e, t);
                },
            };
        })[0],
        d = s.useRef(),
        f = [].concat(c.ctrls),
        h = [],
        p = a.usePrev(e) || 0,
        m = f.slice(e, p);
    function g(e, r) {
        for (var i = e; i < r; i++) {
            var o = f[i] || (f[i] = new ed(null, c.flush)),
                s = n ? n(i, o) : t[i];
            s &&
                ((s = h[i] =
                    (function (e) {
                        var t = es(e);
                        return (a.is.und(t.default) && (t.default = I(t, [!0 === t.immediate && "immediate"])), t);
                    })(s)),
                0 == i && ((d.current = s.ref), (s.ref = void 0)));
        }
    }
    (k(
        function () {
            ((f.length = e), g(p, e));
        },
        [e],
    ),
        k(function () {
            g(0, Math.min(p, e));
        }, r));
    var y = s.useMemo(function () {
            return ew.create(function () {
                return c.ctrls;
            });
        }, []),
        v = f.map(function (e, t) {
            return eh(e, h[t]);
        }),
        b = e_();
    (i.useLayoutEffect(function () {
        (l.current++, (c.ctrls = f), d.current && (d.current.current = y));
        var e = c.queue;
        (e.length &&
            ((c.queue = []),
            a.each(e, function (e) {
                return e();
            })),
            a.each(m, function (e) {
                return e.dispose();
            }),
            a.each(f, function (e, t) {
                (ep(e, v[t]), e.start({ default: b }));
                var r = h[t];
                r && (d.current ? e.queue.push(r) : e.start(r));
            }));
    }),
        a.useOnce(function () {
            return function () {
                a.each(c.ctrls, function (e) {
                    return e.dispose();
                });
            };
        }));
    var _ = v.map(function (e) {
        return o({}, e);
    });
    return n || 3 == arguments.length ? [_, y.start, y.stop] : _;
}
function ex(e, t) {
    var r = a.is.fun(e),
        n = eE(1, r ? e : [e], r ? t || [] : t),
        i = n[0][0],
        o = n[1],
        s = n[2];
    return r || 2 == arguments.length ? [i, o, s] : i;
}
function eT(e, t, r) {
    var n = a.is.fun(t) && t;
    n && !r && (r = []);
    var o = [],
        s = eE(
            e,
            function (e, r) {
                return ((o[e] = r), R(t, e, r));
            },
            r || [{}],
        );
    if (
        (i.useLayoutEffect(function () {
            for (var e = a.is.obj(t) && t.reverse, r = 0; r < o.length; r++) {
                var n = o[r + (e ? 1 : -1)];
                n && o[r].update({ to: n.springs }).start();
            }
        }, r),
        n || 3 == arguments.length)
    ) {
        var l = s[1];
        return (
            (s[1] = p.useCallbackOne(function (e) {
                var t = a.is.obj(e) && e.reverse;
                return l(function (r, n) {
                    var i = R(e, r, n),
                        a = o[r + (t ? 1 : -1)];
                    return (a && (i.to = a.springs), i);
                });
            }, r)),
            s
        );
    }
    return s[0];
}
var eC = "mount",
    eP = "enter",
    eS = "update",
    ek = "leave";
function eA(e, t, r) {
    var n,
        l,
        u,
        c,
        d,
        f = t.ref,
        h = t.reset,
        p = t.sort,
        m = t.trail,
        g = void 0 === m ? 0 : m,
        y = t.expires,
        v = void 0 === y || y,
        b = a.toArray(e),
        _ = [],
        w =
            ((n = b),
            (u = (l = t).key),
            (d = void 0 === (c = l.keys) ? u : c),
            a.is.und(d) ? n : a.is.fun(d) ? n.map(d) : a.toArray(d)),
        E = s.useRef(null),
        x = h ? null : E.current;
    (i.useLayoutEffect(function () {
        E.current = _;
    }),
        a.useOnce(function () {
            return function () {
                return a.each(E.current, function (e) {
                    (e.expired && clearTimeout(e.expirationId), e.ctrl.dispose());
                });
            };
        }));
    var T = [];
    if (
        (x &&
            a.each(x, function (e, t) {
                e.expired ? clearTimeout(e.expirationId) : ~(t = T[t] = w.indexOf(e.key)) && (_[t] = e);
            }),
        a.each(b, function (e, t) {
            _[t] || (_[t] = { key: w[t], item: e, phase: eC, ctrl: new ed() });
        }),
        T.length)
    ) {
        var C = -1;
        a.each(T, function (e, r) {
            var n = x[r];
            ~e ? ((C = _.indexOf(n)), (_[C] = o(o({}, n), {}, { item: b[e] }))) : t.leave && _.splice(++C, 0, n);
        });
    }
    a.is.fun(p) &&
        _.sort(function (e, t) {
            return p(e.item, t.item);
        });
    var P = -g,
        S = a.useForceUpdate(),
        k = I(t),
        M = new Map();
    a.each(_, function (e, r) {
        var n,
            i,
            s = e.key,
            l = e.phase;
        if (l == eC) ((n = t.enter), (i = eP));
        else {
            var u = 0 > w.indexOf(s);
            if (l != ek)
                if (u) ((n = t.leave), (i = ek));
                else {
                    if (!(n = t.update)) return;
                    i = eS;
                }
            else {
                if (u) return;
                ((n = t.enter), (i = eP));
            }
        }
        if (((n = A(n, e.item, r)), !(n = a.is.obj(n) ? N(n) : { to: n }).config)) {
            var c = t.config || k.config;
            n.config = A(c, e.item, r);
        }
        var d = o(o({}, k), {}, { delay: (P += g), reset: !1 }, n);
        i == eP && a.is.und(d.from) && (d.from = A(a.is.und(t.initial) || x ? t.from : t.initial, e.item, r));
        var f = d.onRest;
        d.onRest = d.onNoopRest = function (e) {
            var t = E.current,
                r = t.find(function (e) {
                    return e.key === s;
                });
            if (r) {
                if ((a.is.fun(f) && !0 !== e.noop && f(e, r), e.cancelled && r.phase != eS)) {
                    r.phase = l;
                    return;
                }
                if (r.ctrl.idle) {
                    var n = t.every(function (e) {
                        return e.ctrl.idle;
                    });
                    if (r.phase == ek) {
                        var i = A(v, r.item);
                        if (!1 !== i) {
                            var o = !0 === i ? 0 : i;
                            if (((r.expired = !0), !n && o > 0)) {
                                o <= 0x7fffffff && (r.expirationId = setTimeout(S, o));
                                return;
                            }
                        }
                    }
                    n &&
                        t.some(function (e) {
                            return e.expired;
                        }) &&
                        S();
                }
            }
        };
        var h = eh(e.ctrl, d);
        M.set(e, { phase: i, springs: h, payload: d });
    });
    var R = e_();
    i.useLayoutEffect(
        function () {
            a.each(_, function (e) {
                e.ctrl.start({ default: R });
            });
        },
        [R],
    );
    var O = s.useMemo(function () {
        return ew.create(function () {
            return E.current.map(function (e) {
                return e.ctrl;
            });
        });
    }, []);
    (s.useImperativeHandle(f, function () {
        return O;
    }),
        i.useLayoutEffect(
            function () {
                a.each(M, function (e, t) {
                    var r = e.phase,
                        n = e.springs,
                        i = e.payload;
                    (ep(t.ctrl, n),
                        R.cancel ||
                            ((t.phase = r),
                            r == eP && t.ctrl.start({ default: R }),
                            t.ctrl[f ? "update" : "start"](i)));
                });
            },
            h ? void 0 : r,
        ));
    var D = function (e) {
        return s.createElement(
            s.Fragment,
            null,
            _.map(function (t, r) {
                var n = e(o({}, (M.get(t) || t.ctrl).springs), t.item, t, r);
                return n && n.type
                    ? s.createElement(
                          n.type,
                          o({}, n.props, { key: a.is.str(t.key) || a.is.num(t.key) ? t.key : t.ctrl.id, ref: n.ref }),
                      )
                    : n;
            }),
        );
    };
    return 3 == arguments.length ? [D, O.start, O.stop] : D;
}
var eM = (function (e) {
    function t(t, r) {
        (((n = e.call(this) || this).source = t),
            (n.key = void 0),
            (n.idle = !0),
            (n.calc = void 0),
            (n.calc = a.createInterpolator.apply(void 0, r)));
        var n,
            i = n._get(),
            o = a.is.arr(i) ? f.AnimatedArray : f.AnimatedValue;
        return (f.setAnimated(v(n), o.create(i)), n);
    }
    d(t, e);
    var r = t.prototype;
    return (
        (r.advance = function (e) {
            var t = this._get(),
                r = this.get();
            a.isEqual(t, r) || (f.getAnimated(this).setValue(t), this._onChange(t, this.idle));
        }),
        (r._get = function () {
            var e = a.is.arr(this.source)
                ? this.source.map(function (e) {
                      return e.get();
                  })
                : a.toArray(this.source.get());
            return this.calc.apply(this, e);
        }),
        (r._reset = function () {
            (a.each(f.getPayload(this), function (e) {
                return e.reset();
            }),
                e.prototype._reset.call(this));
        }),
        (r._start = function () {
            ((this.idle = !1),
                e.prototype._start.call(this),
                h.skipAnimation ? ((this.idle = !0), this.advance()) : h.frameLoop.start(this));
        }),
        (r._attach = function () {
            var e = this,
                t = !0,
                r = 1;
            (a.each(a.toArray(this.source), function (n) {
                (Y(n) && (n.idle || (t = !1), (r = Math.max(r, n.priority + 1))), n.addChild(e));
            }),
                (this.priority = r),
                t || (this._reset(), this._start()));
        }),
        (r._detach = function () {
            var e = this;
            (a.each(a.toArray(this.source), function (t) {
                t.removeChild(e);
            }),
                (this.idle = !0));
        }),
        (r.onParentChange = function (t) {
            ("start" == t.type
                ? this.advance()
                : "change" == t.type
                  ? this.idle
                      ? this.advance()
                      : t.idle &&
                        ((this.idle = a.toArray(this.source).every(function (e) {
                            return !1 !== e.idle;
                        })),
                        this.idle &&
                            (this.advance(),
                            a.each(f.getPayload(this), function (e) {
                                e.done = !0;
                            })))
                  : "priority" == t.type &&
                    (this.priority = a.toArray(this.source).reduce(function (e, t) {
                        return Math.max(e, (t.priority || 0) + 1);
                    }, 0)),
                e.prototype.onParentChange.call(this, t));
        }),
        t
    );
})(X);
(a.Globals.assign({
    createStringInterpolator: b.createStringInterpolator,
    to: function (e, t) {
        return new eM(e, t);
    },
}),
    Object.keys(_).forEach(function (e) {
        "default" !== e &&
            Object.defineProperty(t, e, {
                enumerable: !0,
                get: function () {
                    return _[e];
                },
            });
    }),
    Object.defineProperty(t, "FrameLoop", {
        enumerable: !0,
        get: function () {
            return a.FrameLoop;
        },
    }),
    Object.defineProperty(t, "Globals", {
        enumerable: !0,
        get: function () {
            return a.Globals;
        },
    }),
    Object.defineProperty(t, "createInterpolator", {
        enumerable: !0,
        get: function () {
            return a.createInterpolator;
        },
    }),
    (t.BailSignal = G),
    (t.Controller = ed),
    (t.FrameValue = X),
    (t.Interpolation = eM),
    (t.Spring = function (e) {
        return (0, e.children)(ex(y(e, ["children"])));
    }),
    (t.SpringContext = eb),
    (t.SpringHandle = ew),
    (t.SpringValue = er),
    (t.Trail = function (e) {
        var t = e.items,
            r = e.children,
            n = y(e, ["items", "children"]),
            i = eT(t.length, n);
        return t.map(function (e, t) {
            var n = r(e, t);
            return a.is.fun(n) ? n(i[t]) : n;
        });
    }),
    (t.Transition = function (e) {
        var t = e.items,
            r = e.children,
            n = y(e, ["items", "children"]);
        return s.createElement(s.Fragment, null, eA(t, n)(r));
    }),
    (t.config = w),
    (t.inferTo = N),
    (t.interpolate = function (e) {
        for (var t = arguments.length, r = Array(t > 1 ? t - 1 : 0), n = 1; n < t; n++) r[n - 1] = arguments[n];
        return (g.deprecateInterpolate(), new eM(e, r));
    }),
    (t.to = function (e) {
        for (var t = arguments.length, r = Array(t > 1 ? t - 1 : 0), n = 1; n < t; n++) r[n - 1] = arguments[n];
        return new eM(e, r);
    }),
    (t.update = function () {
        return a.Globals.frameLoop.advance();
    }),
    (t.useChain = function (e, t, r) {
        (void 0 === r && (r = 1e3),
            i.useLayoutEffect(function () {
                if (t) {
                    var n = 0;
                    a.each(e, function (e, i) {
                        if (e.current) {
                            var o = e.current.controllers;
                            if (o.length) {
                                var s = r * t[i];
                                (isNaN(s) ? (s = n) : (n = s),
                                    a.each(o, function (e) {
                                        (a.each(e.queue, function (e) {
                                            e.delay = s + (e.delay || 0);
                                        }),
                                            e.start());
                                    }));
                            }
                        }
                    });
                } else {
                    var i = Promise.resolve();
                    a.each(e, function (e) {
                        var t = e.current || {},
                            r = t.controllers,
                            n = t.start;
                        if (r && r.length) {
                            var o = r.map(function (e) {
                                var t = e.queue;
                                return ((e.queue = []), t);
                            });
                            i = i.then(function () {
                                return (
                                    a.each(r, function (e, t) {
                                        var r;
                                        return (r = e.queue).push.apply(r, o[t]);
                                    }),
                                    n()
                                );
                            });
                        }
                    });
                }
            }));
    }),
    (t.useSpring = ex),
    (t.useSprings = eE),
    (t.useTrail = eT),
    (t.useTransition = eA));
