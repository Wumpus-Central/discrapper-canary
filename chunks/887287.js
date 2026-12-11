n.d(t, { A: () => eL });
var i = n(855986),
    r = n(73153),
    a = n(684013),
    s = n(626584),
    l = n(787763),
    o = n(46653),
    d = n(83880),
    c = n(9302),
    u = n(206885),
    _ = n(41984);
let E = new Set(["SplashScreenClass"]);
var A = n(661886),
    f = n(682763),
    h = n(129230),
    I = n(777334),
    p = n(861862),
    m = n(515183),
    g = n(244055);
n(672396);
var T = n(652215);
let S = {};
function N(e) {
    return p.default.getTrackedGameByPid(e)?.overlayMethod ?? null;
}
function C(e) {
    return S[e] ?? {};
}
function O(e, t) {
    let n = S[e]?.error,
        i = S[e]?.error_description;
    ((S[e] = { ...S[e], ...t }), null != n && (S[e].error = n), null != i && (S[e].error_description = i));
}
function R(e, t) {
    let n = l.Ay.getGameOrTransformedSubgameForPID(e);
    return { crash_type: t, gameName: n?.name };
}
class y extends i.Ay.Store {
    static displayName = "Overlay-v3-Native-Analytics-Store";
    initialize() {
        this.waitFor(p.default, g.A, l.Ay);
    }
    getData(e) {
        return C(e);
    }
    getCrashExtra(e, t) {
        return R(e, t);
    }
}
let L = new y(
    r.h,
    __OVERLAY__ || !u.O
        ? {}
        : {
              OVERLAY_V3_PRE_CREATE_POPOUT: function (e) {
                  let { createWindowTriggeringPID: t } = e;
                  return (O(t, { mounting_started_at: new Date().getTime() }), !0);
              },
              OVERLAY_V3_POST_CREATE_POPOUT: function (e) {
                  let { createWindowTriggeringPID: t } = e,
                      n = C(t)?.mounting_started_at ?? new Date().getTime(),
                      i = {
                          renderer_started: !0,
                          fullscreen_type: (0, m.ph)(t),
                          graphics_info_after: new Date().getTime() - n,
                      };
                  return (O(t, i), !0);
              },
              OVERLAY_V3_CREATE_WINDOW_HANDLE_SUCCESS: function (e) {
                  let { createWindowTriggeringPID: t } = e,
                      n = C(t)?.mounting_started_at ?? new Date().getTime();
                  return (O(t, { renderer_started_after: new Date().getTime() - n }), !0);
              },
              OVERLAY_V3_NATIVE_DESTROY_HOST_WINDOW: function (e) {
                  let { lastAssociatedPID: t } = e;
                  if (-1 !== t) return (h.default.track(T.HAw.OVERLAY_HOOK_RESULT, C(t)), (S = {}), !0);
              },
              OVERLAY_SUCCESSFULLY_SHOWN: function (e) {
                  let t,
                      { pid: n } = e,
                      i = C(n)?.mounting_started_at ?? new Date().getTime();
                  return (
                      O(n, { total_mount_time_ms: null != i ? new Date().getTime() - i : void 0, success: !0 }),
                      (t = N(n)),
                      (S[n] = { ...S[n], overlay_method: null != t ? _.Ue[t] : _.Ue[_.Ue.OutOfProcess] }),
                      !0
                  );
              },
              OVERLAY_CRASHED: function (e) {
                  let { pid: t, error: n, crashType: i } = e,
                      r = n instanceof Error ? n : Error(n ?? "Unknown error");
                  return (
                      "native" === i
                          ? (-1 !== t && O(t, { host_crash_count: 1, error: r.message, error_description: r.stack }),
                            (0, I.St)(r, _.Ue.OutOfProcess, { extra: R(t, "host") }))
                          : (-1 !== t &&
                                O(t, { renderer_crash_count: 1, error: r.message, error_description: r.stack }),
                            (0, I.St)(r, _.Ue.OutOfProcess, { extra: R(t, "renderer") })),
                      !0
                  );
              },
              OVERLAY_V3_NATIVE_TRACK_GAME: function (e) {
                  let { pid: t } = e;
                  return (
                      !(function (e) {
                          if (null != S[e]) return;
                          let t = l.Ay.getGameOrTransformedSubgameForPID(e),
                              n = N(e);
                          S[e] = {
                              overlay_method: null != n ? _.Ue[n] : _.Ue[_.Ue.OutOfProcess],
                              success: !1,
                              game_name: t?.name ?? null,
                              game_id: t?.id ?? null,
                              error: null,
                              error_description: null,
                              renderer_started: !1,
                              renderer_started_after: null,
                              renderer_ready_after: null,
                              renderer_load_succeeded_after: null,
                              renderer_crash_count: 0,
                              renderer_load_failures: 0,
                              renderer_ignored_paints: 0,
                              host_crash_count: 0,
                          };
                      })(t),
                      !0
                  );
              },
          },
);
var b = n(812729),
    D = n.n(b),
    v = n(611599),
    P = n(293432),
    M = n(96175),
    U = n(392164);
let w = new v.Vy("OverlayV3NativeClickZoneStore"),
    G = null,
    x = [],
    k = [],
    F = {},
    B = !1,
    V = null,
    H = { x: 0, y: 0 };
function j(e) {
    return { name: e.name, left: e.left, top: e.top, right: e.right, bottom: e.bottom };
}
function W(e, t) {
    let n;
    if ((0 === e.length && (null != (n = P.A.getWindow(U.f)) && $(n, null, H), (V = null)), null == G))
        return void w.error("Overlay module not found");
    let i = G?.getLastAssociatedPID() ?? -1;
    try {
        let n = e.map(j);
        (D()(e, x) || (0, f._r)(i, "capture_zones_set", { source: t, capture_zones: n, rawZones: e }),
            G.setCaptureZones(n));
    } catch (e) {
        w.error("Error setting capture zones:", e);
    }
}
function Y(e) {
    for (let e of Object.values(F)) null != e && clearTimeout(e);
    ((F = {}), (x = []), (k = []), W([], e));
}
function K(e, t, n, i, r) {
    t.dispatchEvent(
        new MouseEvent(n, {
            screenX: i.x,
            screenY: i.y,
            clientX: i.x,
            clientY: i.y,
            bubbles: !0,
            view: e,
            relatedTarget: r,
        }),
    );
}
function $(e, t, n) {
    if (t === V) return;
    let i = V;
    ((V = t), null != i && K(e, i, "mouseout", n, t), null != t && K(e, t, "mouseover", n, i));
}
function z(e, t, n, i) {
    let r = P.A.getWindow(U.f);
    if (null == r) return;
    let a = { x: Math.ceil(n * r.innerWidth), y: Math.ceil(i * r.innerHeight) };
    if (((H = a), t === M.VD.MouseOut)) return void $(r, null, a);
    let s = r.document.elementFromPoint(a.x, a.y);
    ($(r, s, a), null != s && t !== M.VD.MouseOver && K(r, s, (0, M.Br)(t), a, null));
}
class X extends i.Ay.Store {
    static displayName = "Overlay-v3-Native-Debug-Module-Store";
    initialize() {
        this.waitFor(g.A, P.A);
    }
    getClickZones() {
        return x;
    }
    getFocusLostStoredClickZones() {
        return k;
    }
}
let q = new X(
    r.h,
    __OVERLAY__ || !u.O
        ? {}
        : {
              OVERLAY_V3_LOAD_NATIVE_MODULE_SUCCESS: function () {
                  return null == (G = g.A.getNativeModule()) || !!B || ((B = !0), G.setCaptureZoneCallback(z), !0);
              },
              OVERLAY_V3_LOAD_NATIVE_MODULE_FAILED: function () {
                  return ((G = null), !0);
              },
              OVERLAY_SET_CLICK_ZONES: function (e) {
                  let { zones: t } = e;
                  return (
                      !(function (e, t) {
                          if (!g.A.isOverlayEnabled) {
                              if (0 === x.length) return;
                              Y("overlay_disabled");
                              return;
                          }
                          (!(function (e) {
                              let t = new Map();
                              for (let n of e) {
                                  let e = F[n.name];
                                  null != e && clearTimeout(e);
                                  let i = n.expireAfterMs ?? 3e4;
                                  if (0 === i) {
                                      delete F[n.name];
                                      continue;
                                  }
                                  let r = t.get(i);
                                  if (null == r) {
                                      let e = setTimeout(() => {
                                          !(function (e) {
                                              let t = Object.keys(F).filter((t) => F[t] === e);
                                              for (let n of (null != e && clearTimeout(e), t)) delete F[n];
                                              let n = k.filter((e) => !t.includes(e.name));
                                              ((k.length > 0 && 0 === x.length) || ((x = n), W(n, "timer_expired")),
                                                  (k = [...n]));
                                          })(e);
                                      }, i);
                                      ((r = e), t.set(i, r));
                                  }
                                  F[n.name] = r;
                              }
                          })(e),
                              W(e, t),
                              (x = e),
                              (k = [...e]));
                      })(t, "set_click_zones"),
                      !0
                  );
              },
              OVERLAY_FOCUSED: function (e) {
                  let { pid: t } = e;
                  return (
                      null == t
                          ? 0 !== x.length && ((k = [...x]), (x = []), W([], "store_click_zones"))
                          : x.length > 0 || W((x = [...k]), "refresh_click_zones"),
                      !0
                  );
              },
              OVERLAY_UI_FOCUSED_PID: function (e) {
                  let { pid: t } = e;
                  return (
                      -1 !== t &&
                      0 !== x.length &&
                      (queueMicrotask(() => {
                          x.length > 0 && W(x, "ui_focused_pid");
                      }),
                      !1)
                  );
              },
              OVERLAY_V3_NATIVE_REFRESH_HOST_WINDOW: function () {
                  return (Y("refresh_host_window"), !0);
              },
              OVERLAY_CRASHED: function (e) {
                  return (Y("crashed"), !0);
              },
          },
);
var Q = n(321090),
    Z = n(127242),
    J = n(499979),
    ee = n(394072),
    et = n(644434);
let en = new s.A("OverlayV3Store"),
    ei = new Set(),
    er = new Set(),
    ea = null,
    es = null,
    el = null,
    eo = null,
    ed = null,
    ec = null,
    eu = null,
    e_ = null,
    eE = {},
    eA = {},
    ef = {};
function eh(e, t) {
    (null == ef[e] && (ef[e] = new Set()), ef[e].add(t));
}
function eI(e, t) {
    if (null != ea) {
        null != t && (eA[e] = t);
        try {
            if ((ea.trackGame(e), ei.has(e))) return;
            (ei.add(e),
                (0, f.dK)(e, "maybeTrackGame", { newOverlayMethod: null != t ? _.Ue[t] : null }),
                a.A.updateOverlayState(e, _.AR.WAITING_FOR_POPOUT_OPEN, "OverlayStore.maybeTrackGame"));
        } catch (t) {
            (en.error("Error tracking game:", t), (0, f.mD)(e, t, { crashType: "renderer" }));
        }
    }
}
function ep(e) {
    if (!ei.has(e)) return;
    let t = eA[e],
        n = eE[e];
    ((0, f.dK)(e, "removeTrackedGame", { overlayMethod: null != t ? _.Ue[t] : null, overlayState: n }),
        ei.delete(e),
        delete eE[e],
        delete eA[e],
        er.delete(e));
    try {
        if (null == ea) return;
        (ea.untrackGame(e), en.verbose(`Removing tracked game ${e}`));
        let t = ei.values().next().value;
        eu === e && (eu = t ?? null);
    } catch (t) {
        (en.error("Error removing tracked game:", t), (0, f.mD)(e, t, { crashType: "native" }));
    }
}
function em(e) {
    let t = l.Ay.getGameOrTransformedSubgameForPID(e);
    a.A.setAssociatedGame(eu ?? -1, e, t);
}
function eg() {
    null == ec ||
        ed !== ec ||
        (null != ea &&
            ((ec = null),
            (0, f.dK)(ed, "renderer_window_refreshing_finished"),
            ea.readyToShow?.(ed),
            a.A.updateOverlayState(ed, _.AR.OVERLAY_RENDERING, "checkPopoutRefresh"),
            en.verbose(`Showing overlay v3 for pid ${ed}`)));
}
function eT(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    if (null != e) {
        let t = eA[e] === _.Ue.OutOfProcessLimitedInteraction;
        if (t !== e_) {
            e_ = t;
            try {
                "function" == typeof ea?.setLimitedInteraction
                    ? (en.info("Setting limited interaction", t),
                      (0, f._r)(e, "focus_and_interaction_set", { isLimitedInteraction: t, focusable: !t }),
                      ea.setLimitedInteraction(t))
                    : en.info("No setLimitedInteraction function found, skipping");
            } catch (t) {
                (en.error("Error setting limited interaction mode:", t), (0, f.mD)(e, t, { crashType: "native" }));
            }
        }
    }
    a.A.setFocusedPID(0 === e ? null : e, t, n);
}
function eS() {
    eT(null, null, !0);
}
function eN(e) {
    if (A.A.getPopoutInitializationStages().allDone) {
        if (!er.has(e))
            return void a.A.updateOverlayState(e, _.AR.WAITING_FOR_SUCCESSFUL_SHOW, "maybeTrackSuccessfullyShown");
        a.A.successfullyShown(e);
    }
}
async function eC() {
    (g.A.isModuleLoaded || g.A.isModuleLoading || (await (0, f.P_)()),
        (ea = await (async function () {
            let e,
                t = g.A.isModuleLoaded,
                n = g.A.getNativeModule();
            if (t && null != n) return (await (0, J.yy)(1e3), n);
            if (t && null == n) throw Error("Native module loaded but not found in store");
            let i = new Promise((e) => {
                setTimeout(() => {
                    e();
                }, 5e3);
            });
            function a() {
                e?.();
            }
            let s = new Promise((t) => {
                ((e = t),
                    r.h.subscribe("OVERLAY_V3_LOAD_NATIVE_MODULE_SUCCESS", a),
                    r.h.subscribe("OVERLAY_V3_LOAD_NATIVE_MODULE_FAILED", a));
            });
            try {
                await Promise.race([i, s]);
            } finally {
                (r.h.unsubscribe("OVERLAY_V3_LOAD_NATIVE_MODULE_SUCCESS", a),
                    r.h.unsubscribe("OVERLAY_V3_LOAD_NATIVE_MODULE_FAILED", a));
            }
            return g.A.getNativeModule();
        })()));
}
function eO(e) {
    let { pid: t, windowHandle: n } = e;
    return (
        null != n && null != t && eh(t, (0, M.Oy)(n)),
        (es !== t || el !== n) &&
            (0, f._r)(t ?? es ?? -1, "overlay_focused", { focusedPID: t, focusedWindowHandle: el, windowHandle: n }),
        (es = t),
        (el = n),
        !0
    );
}
class eR extends i.Ay.Store {
    static displayName = "Overlay-V3-Store";
    initialize() {
        this.waitFor(o.default, d.A, L, q, Q.A, Z.A, g.A, A.A, l.Ay);
    }
    isOverlayV3EnabledForPID(e) {
        return ei.has(e);
    }
    getWidgetByType(e) {
        let t = d.A.getLayout(et.GJ);
        if (null != t) {
            let n = t.widgets.find((t) => {
                let n = d.A.getWidget(t);
                return null != n && n.type === e;
            });
            if (null != n) return d.A.getWidget(n) ?? null;
        }
        return null;
    }
    isPinned(e) {
        let t = this.getWidgetByType(e);
        return null != t && t.pinned;
    }
    getTargetPID() {
        return (0, ee.LK)() && (-1 === eo || null == eo) ? c.DEV_PID : (eo ?? -1);
    }
    getFocusedPID() {
        return es;
    }
    getNativeLimitedInteraction() {
        return e_;
    }
    getFocusedWindowHandle() {
        return el;
    }
    getKnownWindowHandlesForPID(e) {
        return null == ef[e] ? null : ef[e];
    }
    isFocused(e) {
        return null != es && -1 !== e && (!!ei.has(e) || e === c.DEV_PID) && es === e;
    }
    getFocusedRunningGame() {
        return null == es ? null : (l.Ay.getGameOrTransformedSubgameForPID(es) ?? null);
    }
    isReady(e) {
        return !!ei.has(e) && eE[e] === _.AR.OVERLAY_RENDERING;
    }
    getOverlayState(e) {
        return eE[e] ?? null;
    }
    getIsOverlayPreShown(e) {
        let t = eE[e];
        return null != t && M.Ms.has(t);
    }
    getOverlayMethod(e) {
        return eA[e] ?? null;
    }
}
let ey = new eR(
        r.h,
        __OVERLAY__ || !u.O
            ? { OVERLAY_FOCUSED: eO }
            : {
                  OVERLAY_UPDATE_OVERLAY_METHOD: function (e) {
                      (en.verbose("Updating OverlayMethod", e),
                          (async function (e) {
                              (e.overlayMethod === _.Ue.OutOfProcess ||
                              e.overlayMethod === _.Ue.OutOfProcessLimitedInteraction
                                  ? (await eC(), eI(e.pid, e.overlayMethod))
                                  : ep(e.pid),
                                  ey.emitChange());
                          })(e));
                  },
                  OVERLAY_UPDATE_OVERLAY_STATE: function (e) {
                      eE[e.pid] = e.overlayState;
                  },
                  OVERLAY_FOCUSED: eO,
                  OVERLAY_OOP_UI_INITIALIZED: function () {
                      ei.forEach((e) => {
                          eN(e);
                      });
                  },
                  OVERLAY_OOP_UI_SHOW_INACTIVE_SUCCESS: function () {
                      ea?.onNativePopoutShowInactiveSuccess?.();
                  },
                  OVERLAY_UI_FOCUSED_PID: function (e) {
                      let { pid: t, windowHandle: n } = e;
                      ((ed = t),
                          eg(),
                          null != n && null != t && eh(t, (0, M.Oy)(n)),
                          null != ea &&
                              (null != n || ea.version?.() > 0) &&
                              ea.setRenderingWindowHandle?.((0, M.Oy)(n ?? "0"), t));
                  },
                  OVERLAY_V3_PRE_CREATE_POPOUT: function () {
                      e_ = null;
                  },
                  OVERLAY_V3_POST_CREATE_POPOUT: function (e) {
                      let { createWindowTriggeringPID: t } = e;
                      (em(t), (eu = t), (eo = t), (0, c.is)(t));
                  },
                  OVERLAY_V3_CREATE_WINDOW_HANDLE_SUCCESS: function (e) {
                      let { createWindowTriggeringPID: t, nativeWindowHandle: n } = e;
                      a.A.updateOverlayState(
                          t,
                          _.AR.WAITING_FOR_MODULE_POPOUT_CAPTURE,
                          "handleOverlayCreateWindowHandleSuccess",
                      );
                  },
                  OVERLAY_V3_WINDOW_CREATION_FAILURE: function (e) {
                      let { createWindowTriggeringPID: t, error: n, nativeWindowHandle: i } = e;
                      (a.A.updateOverlayState(t, _.AR.OVERLAY_CRASHED_DISABLED, "handleOverlayWindowCreationFailure"),
                          (0, f._r)(t, "renderer_window_mounting_failed", {
                              error: n,
                              popoutInitializationStages: A.A.getPopoutInitializationStages(),
                          }));
                  },
                  OVERLAY_V3_LOAD_NATIVE_MODULE_SUCCESS: function () {
                      ((ea = g.A.getNativeModule()),
                          (async function () {
                              if (!g.A.isOverlayEnabled)
                                  return void (function () {
                                      try {
                                          for (let e of ei) ea?.untrackGame(e);
                                          (ei.clear(),
                                              (0, f._r)(null, "clearTrackedGames"),
                                              (eE = {}),
                                              (eA = {}),
                                              er.clear(),
                                              en.verbose("Cleared all tracked games"));
                                      } catch (e) {
                                          (en.error("Error clearing tracked games:", e),
                                              (0, f.mD)(-1, e, { crashType: "native" }));
                                      }
                                  })();
                              await eC();
                              let e = new Set(
                                  l.Ay.getRunningGames()
                                      .filter((e) => l.Ay.getOverlayEnabledForGame(e))
                                      .map((e) => e.pid),
                              );
                              for (let t of new Set([...ei].filter((t) => !e.has(t)))) ep(t);
                              for (let e of ei) eI(e);
                          })());
                  },
                  OVERLAY_V3_LOAD_NATIVE_MODULE_FAILED: function () {
                      ea = null;
                  },
                  OVERLAY_V3_NATIVE_REFRESH_HOST_WINDOW: function (e) {
                      let { refreshingPID: t } = e;
                      return (
                          en.verbose(`Refreshing OOP host window for pid ${t}`),
                          (ec = t),
                          (eu = t),
                          (eo = t),
                          (0, c.is)(t),
                          em(t),
                          eg(),
                          !0
                      );
                  },
                  OVERLAY_V3_NATIVE_DESTROY_HOST_WINDOW: function () {
                      var e;
                      (eS(),
                          null != eu && null != ef[(e = eu)] && (ef[e] = new Set()),
                          (eu = null),
                          (eo = null),
                          (0, c.is)(-1),
                          (e_ = null));
                  },
                  OVERLAY_V3_NATIVE_FOCUS_GAINED: function (e) {
                      let { pid: t, windowHandle: n, windowClass: i } = e;
                      null != i && E.has(i)
                          ? eS()
                          : (eT(t, null != n ? (0, M.Oy)(n) : null),
                            t !== es && en.info("OverlayStore: Focused new PID", t));
                  },
                  OVERLAY_V3_NATIVE_FOCUS_LOST: function () {
                      eS();
                  },
                  OVERLAY_V3_NATIVE_SUCCESSFULLY_SHOWN: function (e) {
                      let { pid: t } = e;
                      (er.add(t), eN(t));
                  },
                  OVERLAY_V3_NATIVE_WINDOW_HANDLE_INITIALIZED: function (e) {
                      let { initialized: t } = e;
                      if (t) {
                          let e = eo ?? -1;
                          (A.A.getPopoutInitializationStages().reactInitializationStarted
                              ? a.A.updateOverlayState(
                                    e,
                                    _.AR.WAITING_FOR_SUCCESSFUL_SHOW,
                                    "handleOverlayV3WindowHandleInitialized",
                                )
                              : a.A.updateOverlayState(
                                    e,
                                    _.AR.WAITING_FOR_REACT_INITIALIZATION,
                                    "handleOverlayV3WindowHandleInitialized",
                                ),
                              (0, f._r)(e, "window_handle_initialized"));
                      }
                  },
              },
    ),
    eL = ey;
