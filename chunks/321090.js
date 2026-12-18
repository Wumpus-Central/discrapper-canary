var i = n(855986),
    r = n(73153),
    a = n(77729),
    s = n(626584),
    l = n(253400),
    o = n(206885),
    d = n(41984),
    u = n(244055);
let c = new s.A("OverlayV3NativeGPUBoostManager"),
    _ = new Set(),
    E = !1,
    f = !1;
function A(e, t) {
    (t ? _.add(e) : _.delete(e), I());
}
function h() {
    (_.clear(), I());
}
async function I() {
    try {
        let e = !f && _.size > 0;
        if (E === e || !o.O) return;
        let t = await a.A?.processUtils?.getGpuProcessId?.();
        if (null == t) return;
        (l.Ay.SetGPUBoostEnabledByPid(t, e) && (E = e), m.emitChange());
    } catch (e) {
        (e.message?.includes("IPC method called after context was released") && h(),
            c.error("Error during GPU boost request flush:", e));
    }
}
class p extends i.Ay.Store {
    static displayName = "Overlay-v3-Native-GPU-Boost-Store";
    initialize() {
        this.waitFor(u.A);
    }
    getGPUBoostRequests() {
        return _;
    }
    isGPUBoosted() {
        return E;
    }
    getIsDisabledGPUBoost() {
        return f;
    }
}
let m = new p(
    r.h,
    __OVERLAY__ || !o.O
        ? {}
        : {
              OVERLAY_SET_GPU_BOOST_REQUESTED: function (e) {
                  A(e.reason, e.enabled);
              },
              OVERLAY_RENDER_DEBUG_MODE: function (e) {
                  let { enabled: t, mode: n } = e;
                  (n === d.x7.DisabledGPUBoost && ((f = t), I()),
                      n === d.x7.ForceGPUBoost && A(d.y7.DEV_FORCED_GPU_BOOST, t));
              },
              OVERLAY_CRASHED: function () {
                  h();
              },
              OVERLAY_V3_CREATE_WINDOW_HANDLE_SUCCESS: function () {
                  (l.Ay.IsHardwareAcceleratedGPUSchedulingEnabled() &&
                      A(d.y7.HARDWARE_ACCELERATED_GPU_SCHEDULING_ENABLED, !0),
                      A(d.y7.OVERLAY_RENDERING, !0));
              },
              OVERLAY_V3_NATIVE_DESTROY_HOST_WINDOW: function () {
                  h();
              },
              OVERLAY_SET_INPUT_LOCKED: function (e) {
                  A(d.y7.OVERLAY_UNLOCKED, !e.locked);
              },
          },
);
n.d(t, {}, { A: m });
