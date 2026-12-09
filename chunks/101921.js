(r(393431), r(532706), r(42231), r(232424), r(949626), r(767709), r(65162), r(508300));
let a = r.p + "189422196a4f8b53.woff2",
    l = r.p + "cb2006dbced0e246.woff2";
var n,
    o,
    i = r(626584),
    s = r(927813);
(((n = {})[(n.SECONDS_30 = 30 * s.A.Millis.SECOND)] = "SECONDS_30"),
    (n[(n.MINUTES_1 = s.A.Millis.MINUTE)] = "MINUTES_1"),
    (n[(n.MINUTES_2 = 2 * s.A.Millis.MINUTE)] = "MINUTES_2"),
    s.A.Millis.SECOND,
    s.A.Millis.MINUTE,
    new i.A("Clips"),
    s.A.Millis.SECOND,
    s.A.Millis.DAY,
    s.A.Millis.HOUR,
    s.A.Millis.WEEK,
    s.A.Millis.SECOND);
var c = (((o = {}).TEXT = "text"), (o.IMAGE = "image"), o);
let f = { none: 0, small: 1 / 16, medium: 1 / 8, large: 0.25 },
    d = { none: 0, small: 0.02, medium: 0.05, large: 0.1 },
    u = Promise.allSettled(
        [
            { family: "gg sans", url: a, weight: "700" },
            { family: "Noto Sans", url: l, weight: "700" },
        ].map(async (e) => {
            let { family: t, url: r, weight: a } = e,
                l = new FontFace(t, `url(${r})`, { weight: a });
            (self.fonts.add(l), await l.load());
        }),
    ),
    p = { x: 0, y: 0, width: 1, height: 1 };
function h(e, t) {
    let r = new OffscreenCanvas(e, t),
        a = r.getContext("2d");
    if (null == a) throw Error("rasterizeTrack: could not create a 2D canvas context");
    return { canvas: r, ctx: a };
}
async function w(e) {
    let t = await e.convertToBlob({ type: "image/png" });
    return {
        pngBase64: (function (e) {
            let t = new Uint8Array(e),
                r = "";
            for (let e = 0; e < t.length; e += 32768) r += String.fromCharCode(...t.subarray(e, e + 32768));
            return btoa(r);
        })(await t.arrayBuffer()),
        ...p,
    };
}
function g(e) {
    return (e * Math.PI) / 180;
}
self.addEventListener("message", async (e) => {
    let {
        data: { tracks: t, canvasWidth: r, canvasHeight: a, fontFamily: l },
    } = e;
    try {
        let e = await Promise.all(
            t.map((e) =>
                (function (e, t, r, a) {
                    switch (e.type) {
                        case c.TEXT:
                            return (async function (e, t, r, a) {
                                let { canvas: l, ctx: n } = h(t, r);
                                await u;
                                let { text: o, style: i, position: s } = e.data,
                                    c = i.fontSize * r,
                                    d = f[i.strokeWidth] * c;
                                ((n.font = `700 ${c}px ${a}`),
                                    (n.textAlign = "center"),
                                    (n.textBaseline = "alphabetic"));
                                let { fontBoundingBoxAscent: p, fontBoundingBoxDescent: y } = n.measureText(o),
                                    m = (p - y) / 2;
                                return (
                                    n.translate(s.x * t, s.y * r),
                                    n.rotate(g(e.data.rotationDeg ?? 0)),
                                    d > 0 &&
                                        ((n.lineJoin = "round"),
                                        (n.miterLimit = 2),
                                        (n.lineWidth = d),
                                        (n.strokeStyle = i.strokeColor),
                                        n.strokeText(o, 0, m)),
                                    (n.fillStyle = i.color),
                                    n.fillText(o, 0, m),
                                    w(l)
                                );
                            })(e, t, r, a);
                        case c.IMAGE:
                            return (async function (e, t, r) {
                                let { canvas: a, ctx: l } = h(t, r),
                                    {
                                        src: n,
                                        position: o,
                                        widthFraction: i,
                                        rotationDeg: s,
                                        naturalWidth: c,
                                        naturalHeight: f,
                                    } = e.data,
                                    u = await createImageBitmap(
                                        (function (e) {
                                            let t = e.indexOf(","),
                                                r = e.slice(5, t).split(";")[0],
                                                a = atob(e.slice(t + 1)),
                                                l = new Uint8Array(a.length);
                                            for (let e = 0; e < a.length; e++) l[e] = a.charCodeAt(e);
                                            return new Blob([l], { type: r });
                                        })(n),
                                    );
                                try {
                                    let a = i * t,
                                        n = a / (c / f),
                                        p = g(s),
                                        h = d[e.data.shadow ?? "none"];
                                    if (h > 0) {
                                        let t = h * a,
                                            r = 0.4 * t;
                                        ((l.shadowColor = e.data.shadowColor ?? "#000000"),
                                            (l.shadowBlur = t),
                                            (l.shadowOffsetX = -r * Math.sin(p)),
                                            (l.shadowOffsetY = r * Math.cos(p)));
                                    }
                                    (l.translate(o.x * t, o.y * r), l.rotate(p), l.drawImage(u, -a / 2, -n / 2, a, n));
                                } finally {
                                    u.close();
                                }
                                return w(a);
                            })(e, t, r);
                        default:
                            throw Error("rasterizeTrack: unhandled track type");
                    }
                })(e, r, a, l),
            ),
        );
        self.postMessage({ results: e });
    } catch (t) {
        let e = { error: t instanceof Error ? t.message : "Unknown error" };
        self.postMessage(e);
    }
});
