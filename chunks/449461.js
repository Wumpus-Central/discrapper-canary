(n.d(t, { N: () => s }), n(321073));
var i = n(649223);
(n(323874), n(14289), n(35956));
var r = n(696016);
function a(e, t, n) {
    return e
        .map((e) => ({
            track: e,
            start_ms: Math.round((Math.max(e.startSec, t) - t) * 1e3),
            end_ms: Math.round((Math.min(e.endSec, n) - t) * 1e3),
        }))
        .filter((e) => {
            let { start_ms: t, end_ms: n } = e;
            return n > t;
        });
}
async function s(e, t, s) {
    let {
        trimStartSec: l = 0,
        trimEndSec: o = 1 / 0,
        watermark: d = null,
    } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
    if (null != d && !Number.isFinite(o))
        throw Error("buildExportOverlayTracks: a watermark requires a finite trimEndSec");
    let u = a(e, l, o);
    if (0 === u.length && null == d) return [];
    let { width: c, height: _ } = await (async function (e, t) {
        let { width: n, height: r } = await (0, i.N)(e);
        if (t?.width != null && t?.height != null)
            return { width: Math.round(n * t.width), height: Math.round(r * t.height) };
        if (t?.aspectRatio != null) {
            var a;
            let e;
            return { width: Math.round((e = Math.min(n, r * (a = t.aspectRatio)))), height: Math.round(e / a) };
        }
        return { width: n, height: r };
    })(s, t);
    if (null != d) {
        let e,
            t,
            n,
            i,
            s =
                ((e = _ > c),
                (t = Math.min(c, _)),
                (n = (e ? r.Qh : r.Yj) * t),
                (i = (e ? r.DX : r.b1) * t),
                {
                    id: r.I4,
                    type: r.Me.IMAGE,
                    startSec: l,
                    endSec: o,
                    data: {
                        ...d,
                        position: { x: (i + n / 2) / c, y: 0.75 },
                        widthFraction: n / c,
                        rotationDeg: 0,
                        shadow: "small",
                        shadowColor: r.xv,
                    },
                });
        u.push(...a([s], l, o));
    }
    let E = await (async function (e, t, i) {
        if (0 === e.length) return [];
        let r = getComputedStyle(document.body).fontFamily,
            a = "" === r ? "sans-serif" : r,
            s = new Worker(new URL("/assets/" + n.u(922518), n.b));
        try {
            return await new Promise((n, r) => {
                (s.addEventListener(
                    "message",
                    (e) => {
                        let {
                            data: { results: t, error: i },
                        } = e;
                        null != i ? r(Error(i)) : n(t ?? []);
                    },
                    { once: !0 },
                ),
                    s.addEventListener("error", (e) => r(Error(e.message)), { once: !0 }),
                    s.postMessage({ tracks: e, canvasWidth: t, canvasHeight: i, fontFamily: a }));
            });
        } finally {
            s.terminate();
        }
    })(
        u.map((e) => {
            let { track: t } = e;
            return t;
        }),
        c,
        _,
    );
    return [
        {
            segments: u.map((e, t) => {
                let { track: n, start_ms: i, end_ms: a } = e,
                    { pngBase64: s, x: l, y: o, width: d, height: u } = E[t];
                return {
                    start_ms: i,
                    end_ms: a,
                    x: l,
                    y: o,
                    width: d,
                    height: u,
                    opacity: n.id === r.I4 ? 0.65 : 1,
                    kind: "bitmap",
                    png: s,
                };
            }),
        },
    ];
}
