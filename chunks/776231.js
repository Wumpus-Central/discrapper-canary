var i = n(435558),
    r = n.n(i),
    a = n(635377),
    s = n.n(a),
    l = n(488428),
    o = n(158390),
    d = n(373570),
    c = n(515718),
    u = n(209489),
    _ = n(998218),
    E = n(835517),
    A = n(459830),
    f = n(652215);
let h = [
        16, 20, 22, 24, 28, 32, 40, 44, 48, 56, 60, 64, 80, 96, 100, 128, 160, 240, 256, 300, 320, 480, 512, 600, 640,
        1024, 1280, 1536, 2048, 3072, 4096,
    ],
    I = new (s())({ max: 1e3 });
function p(e, t, n) {
    let { callbacks: i, url: r } = t;
    if (e) I.del(r);
    else {
        let { width: e, height: i } = n;
        ((t = { url: r, loaded: !0, width: e, height: i }), I.set(r, t));
    }
    null != i && i.forEach((n) => n(e, t));
}
n.d(
    t,
    { mZ: () => E.A },
    {
        AE: function (e) {
            let {
                    src: t,
                    width: i,
                    height: a,
                    maxWidth: s,
                    maxHeight: o,
                    ratio: u = 1,
                    format: f = null,
                    quality: h = null,
                    animated: I = !1,
                    srcIsAnimated: p = !1,
                } = e,
                m = i,
                g = a;
            (u < 1 && ((m = Math.round(i * u)), (g = Math.round(a * u))),
                null != s && (m = Math.min(m, s)),
                null != o && (g = Math.min(g, o)));
            let T = (0, E.A)();
            return (function (e) {
                let {
                    src: t,
                    sourceWidth: i,
                    sourceHeight: a,
                    targetWidth: s,
                    targetHeight: o,
                    format: u = null,
                    quality: f = null,
                    animated: h = !1,
                    srcIsAnimated: I = !1,
                } = e;
                if (t.startsWith("data:image") || _.A.isDiscordCdnUrl(t)) return t;
                let [p, m] = (function (e) {
                    let [t, n] = e.split("?"),
                        i = l.qg(n);
                    return (delete i[""], [t, i]);
                })(t);
                (null != u && (m.format = u),
                    null != f && (m.quality = f),
                    h && (0, d.Go)(t, I) && ((m.animated = !0), (0, d.mp)(t) && (m.format = "webp")),
                    d.p4.test(t) && (m.format = "webp"));
                let g = (0, c.Uj)({ width: s, height: o, maxWidth: 4096, maxHeight: 4096 });
                if (((s = g.width), (o = g.height), s !== i || o !== a)) {
                    let e = (function (e) {
                            try {
                                let { getAttachmentImageLadderConfig: t } = n(502571),
                                    i = t({ location: e });
                                return !0 === i.enabled ? i : null;
                            } catch {
                                return null;
                            }
                        })("ImageLoaderUtils.getSrcWithWidthAndHeight"),
                        t = { width: s, height: o };
                    (null != e &&
                        (t = (0, A.v7)({
                            targetWidth: s,
                            targetHeight: o,
                            sourceWidth: i,
                            sourceHeight: a,
                            maxUpscale: (0, A.iE)(e, (0, E.A)()),
                            ladder: e.ladder,
                        })),
                        (t.width !== i || t.height !== a) && ((m.width = 0 | t.width), (m.height = 0 | t.height)));
                }
                return (r().isEmpty(m) || (p += "?" + l.As(m)), p);
            })({
                src: t,
                sourceWidth: i,
                sourceHeight: a,
                targetWidth: (m *= T),
                targetHeight: (g *= T),
                format: f,
                quality: h,
                animated: I,
                srcIsAnimated: p,
            });
        },
        LE: function (e) {
            let t = I.get(e);
            return null != t && t.loaded;
        },
        kr: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (t) {
                let t = h.filter((t) => t <= e).pop();
                if (null != t && e / t <= 1.25) return t;
            }
            return h.find((t) => e <= t) ?? h[h.length - 1];
        },
        yt: function (e, t) {
            let n = I.get(e);
            if (null != n && n.loaded)
                return (
                    null != t &&
                        u.A.awaitOnline().then(() => {
                            null != n &&
                                null != n.callbacks &&
                                n.callbacks.forEach((t) => {
                                    null != n ? t(!1, n) : t(!0, { url: e, loaded: !0 });
                                });
                        }),
                    f.tEg
                );
            {
                let i;
                return (
                    null == n &&
                        ((n = { url: e, loaded: !1 }),
                        I.set(e, n),
                        (function e(t) {
                            let n = new Image();
                            ((n.onerror = (function (t, n) {
                                null == t.backoff && (t.backoff = new o.A());
                                let { backoff: i } = t;
                                return async () => {
                                    (await u.A.isOnline(),
                                        i.fails < 5
                                            ? i.fail(() => {
                                                  e(t);
                                              })
                                            : p(!0, t, n));
                                };
                            })(t, n)),
                                (n.onload = () => {
                                    let { backoff: e } = t;
                                    (null != e && e.succeed(), p(!1, t, n));
                                }),
                                (n.src = t.url));
                        })(n)),
                    null != t &&
                        ((i = t.bind(null)), null == n.callbacks && (n.callbacks = new Set()), n.callbacks.add(i)),
                    () => {
                        null != i &&
                            null != n &&
                            (null != n.callbacks && n.callbacks.delete(i), null != n.backoff && n.backoff.cancel());
                    }
                );
            }
        },
    },
);
