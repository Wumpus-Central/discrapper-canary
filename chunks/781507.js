t.d(n, {
    Ft: () => s.default,
    nY: () => c.nY,
    zj: () => c.zj,
    lx: () => c.lx,
    OH: () => c.OH,
    KP: () => c.KP,
    pK: () => c.pK,
    Kb: () => c.Kb,
    KI: () => 4e3,
    _4: () => 2e3,
    bq: () => 2,
    rB: () => m.rB,
    B8: () => l.B8,
    xx: () => l.xx,
    P8: () => i.A,
    Yr: () => u,
});
var s = t(973513);
(t(530567), t(367325), t(894413));
var l = t(565164);
(t(408121), t(931853), t(246047), t(477900));
var r = t(582128);
(t(646514), t(953727), t(710434), t(634156));
var a = t(876230),
    c = t(831056);
function u(e) {
    let { getCurrentVideoTime: n, onAnalytics: t, emitIntervalMs: s, minSegmentDurationMs: l } = e,
        [c, u] = r.useState(null),
        [i, m] = r.useState(!1),
        [d, o] = r.useState(!1),
        [S, f] = r.useState(!1),
        x = (0, r.useRef)(null),
        g = (0, r.useRef)(Date.now()),
        h = (0, r.useRef)(!1),
        v = (0, r.useCallback)(
            (e) => {
                e.segmentEndSec < e.segmentStartSec ||
                    t({
                        start_time: e.startTimeMs,
                        end_time: e.endTimeMs,
                        duration: e.endTimeMs - e.startTimeMs,
                        segment_start_sec: e.segmentStartSec,
                        segment_end_sec: e.segmentEndSec,
                        segment_duration_sec: e.segmentEndSec - e.segmentStartSec,
                    });
            },
            [t],
        ),
        j = (0, r.useCallback)(() => {
            let e = n();
            if (null != e && d && S) {
                let n = Date.now();
                (u({ startTimeMs: n, endTimeMs: n, segmentStartSec: e, segmentEndSec: e }), (h.current = !0));
            }
        }, [n, d, S]),
        b = (0, r.useCallback)(() => {
            let e = n();
            if (null == e || null == c) return;
            let t = Date.now();
            t - g.current < s ||
                e - c.segmentStartSec < l / 1e3 ||
                (v({ ...c, endTimeMs: t, segmentEndSec: e }),
                u({ startTimeMs: t, endTimeMs: t, segmentStartSec: e, segmentEndSec: e }),
                (g.current = t));
        }, [c, v, s, l, n]);
    ((0, r.useEffect)(() => {
        (d && S) || (u(null), (h.current = !1));
    }, [d, S]),
        (0, r.useEffect)(() => {
            if (i && d && S)
                (h.current || j(),
                    (x.current = window.setInterval(() => {
                        b();
                    }, 200)));
            else {
                let e = n();
                if (null != c && null != e) {
                    let n = Date.now();
                    e - c.segmentStartSec > 0.2 && v({ ...c, endTimeMs: n, segmentEndSec: e });
                }
                (u(null), (h.current = !1), null != x.current && (clearInterval(x.current), (x.current = null)));
            }
            return () => {
                null != x.current && (clearInterval(x.current), (x.current = null));
            };
        }, [i, d, S, c, b, v, j, n]));
    let M = (0, r.useCallback)(
            (e) => {
                let t = e ?? n();
                if (null != c && null != t) {
                    let e = Date.now();
                    (t - c.segmentStartSec > 0.2 && v({ ...c, endTimeMs: e, segmentEndSec: t }),
                        u(null),
                        (h.current = !1));
                }
            },
            [c, v, n],
        ),
        N = (0, r.useRef)(M);
    N.current = M;
    let k = (0, r.useCallback)((e, n) => {
            switch (e) {
                case a.Q6.PLAYING:
                    m(!0);
                    break;
                case a.Q6.PAUSED:
                case a.Q6.ENDED:
                    (N.current(), m(!1));
            }
        }, []),
        p = (0, r.useCallback)((e) => {
            o(!0);
        }, []);
    return {
        handlePlayerStateChange: k,
        handleLoadEnd: p,
        handleFirstFrame: (0, r.useCallback)((e) => {
            f(!0);
        }, []),
        handleSeek: (0, r.useCallback)((e) => {
            N.current(e);
        }, []),
    };
}
var i = t(23590);
(t(984212), t(739416), t(920228));
var m = t(61491);
t(645577);
