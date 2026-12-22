n(321073);
var i = n(611599),
    r = n(91242),
    a = n(515718),
    s = n(998979),
    l = n(395771),
    o = n(681971),
    d = n(207228);
let u = new i.Vy("ConjureFrameScreenCapture"),
    c = null,
    _ = null,
    E = !1,
    f = [],
    A = null;
function h() {
    ((E = !0), (_ = null));
}
function I(e) {
    let t = f;
    for (let n of ((f = []), t)) n(e);
}
async function p(e) {
    let t,
        n = c;
    if (null == n) return;
    try {
        t = await (0, a.We)(new Blob([e.image], { type: e.mimeType }));
    } catch (e) {
        c === n &&
            I({ status: "capture_failed", reason: `read failed: ${e instanceof Error ? e.message : String(e)}` });
        return;
    }
    if (c !== n) return;
    let i = Date.now();
    n.hasFrame ||
        ((n.hasFrame = !0),
        u.info(`first frame after ${i - n.startedAt}ms`, {
            applicationId: n.applicationId,
            width: e.width,
            height: e.height,
        }));
    let r = { image: t, width: e.width, height: e.height, capturedAt: i };
    if (!(0, o._)()) {
        (h(), I({ status: "game_not_focused", reason: "player left the game" }));
        return;
    }
    (E || (_ = r), I(r));
}
function m(e) {
    var t;
    let n;
    if (null == r.A.getFrame(e.frameId)) return { status: "capture_failed", reason: "frame closed" };
    let i =
        ((t = e.applicationId),
        null == (n = s.A.getDecision(t, "screen_capture"))
            ? { status: "permission_required", reason: "not granted" }
            : "denied" === n
              ? { status: "permission_denied", reason: "denied" }
              : null);
    return null != i
        ? { ...i, reason: "permission revoked" }
        : e.gate?.isAllowed() === !1
          ? { status: "no_game", reason: "game not targeted" }
          : l.A.isCapturing()
            ? null
            : { status: "capture_failed", reason: "snapshots stopped" };
}
function g() {
    let e = null != c ? m(c) : null;
    null != e && S(e);
}
function T(e, t) {
    for (let n of new Set([r.A, s.A, l.A, ...(e.gate?.stores ?? [])]))
        t ? n.addChangeListener(g) : n.removeChangeListener(g);
}
function S(e) {
    null != c &&
        (u.info(`capture stopped: ${e.reason}`, { applicationId: c.applicationId }),
        T(c, !1),
        (c = null),
        (_ = null),
        null != A && clearTimeout(A),
        (A = null),
        (0, d.ik)(),
        I(e));
}
function N(e) {
    return null != e && Number.isFinite(e) ? Math.min(Math.max(Math.floor(e), 1), 1920) : 1280;
}
function C(e, t) {
    let { status: n, reason: i } = t,
        r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    return (
        ("timeout" === n || "capture_failed" === n ? u.warn : u.info)(`capture ${n}: ${i}`, {
            applicationId: e,
            waitedMs: r,
        }),
        { status: n }
    );
}
n.d(
    t,
    {},
    {
        k: async function (e) {
            let { applicationId: t } = e;
            if (!(0, d.y8)()) return C(t, { status: "unsupported", reason: "media engine" });
            if (e.gate?.isAllowed() === !1) {
                let n = { status: "no_game", reason: "game not targeted" };
                return (c?.frameId === e.frameId && S(n), C(t, n));
            }
            if (!(0, d.aG)()) return C(t, { status: "no_game", reason: "no visible game" });
            if (!1 === e.gameFocused)
                return (h(), C(t, { status: "game_not_focused", reason: "game window not focused" }));
            E = !1;
            let n = N(e.maxWidth),
                i = N(e.maxHeight);
            if (null == c || c.frameId !== e.frameId || c.maxWidth !== n || c.maxHeight !== i) {
                if (
                    (null != c && T(c, !1),
                    (c = {
                        frameId: e.frameId,
                        applicationId: t,
                        maxWidth: n,
                        maxHeight: i,
                        startedAt: Date.now(),
                        hasFrame: !1,
                        gate: e.gate,
                    }),
                    (_ = null),
                    I({ status: "busy", reason: "another request took over the capture" }),
                    !(0, d.it)({ appId: t, appName: e.appName }, { width: n, height: i, intervalMs: 2e3 }, p))
                )
                    return (
                        S({ status: "unsupported", reason: "snapshots did not start" }),
                        C(t, { status: "unsupported", reason: "snapshots did not start" })
                    );
                T(c, !0);
            }
            (null != A && clearTimeout(A),
                (A = setTimeout(() => S({ status: "capture_failed", reason: "idle" }), 3e4)));
            let r = Date.now(),
                a =
                    null != _ && r - _.capturedAt <= 4e3
                        ? _
                        : await new Promise((e) => {
                              let t = setTimeout(() => {
                                  ((f = f.filter((e) => e !== n)),
                                      e(
                                          (0, d.aG)()
                                              ? { status: "timeout", reason: "no frame within 5000ms" }
                                              : { status: "no_game", reason: "game left while waiting" },
                                      ));
                              }, 5e3);
                              function n(n) {
                                  (clearTimeout(t), e(n));
                              }
                              f.push(n);
                          });
            return "status" in a
                ? ("timeout" === a.status && c?.frameId === e.frameId && (0, d.DD)(t, "timeout"),
                  C(t, a, Date.now() - r))
                : ((0, d.DD)(t, null), { status: "ok", image: a.image, width: a.width, height: a.height });
        },
        s: function () {
            null != c && S(m(c) ?? { status: "capture_failed", reason: "stopped" });
        },
    },
);
