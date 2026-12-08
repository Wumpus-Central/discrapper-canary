var i = n(435558),
    r = n.n(i),
    a = n(635377),
    s = n.n(a),
    l = n(488428),
    o = n(373570),
    d = n(273431),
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
                    maxHeight: d,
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
                null != d && (g = Math.min(g, d)));
            let T = (0, E.A)();
            return (function (e) {
                let {
                    src: t,
                    sourceWidth: i,
                    sourceHeight: a,
                    targetWidth: s,
                    targetHeight: d,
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
                    h && (0, o.Go)(t, I) && ((m.animated = !0), (0, o.mp)(t) && (m.format = "webp")),
                    o.p4.test(t) && (m.format = "webp"));
                let g = (0, c.Uj)({ width: s, height: d, maxWidth: 4096, maxHeight: 4096 });
                if (((s = g.width), (d = g.height), s !== i || d !== a)) {
                    let e = (function (e) {
                            try {
                                let { getAttachmentImageLadderConfig: t } = n(502571),
                                    i = t({ location: e });
                                return !0 === i.enabled ? i : null;
                            } catch {
                                return null;
                            }
                        })("ImageLoaderUtils.getSrcWithWidthAndHeight"),
                        t = { width: s, height: d };
                    (null != e &&
                        (t = (0, A.v7)({
                            targetWidth: s,
                            targetHeight: d,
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
        sM: function (e) {
            I.peek(e)?.loaded === !0 && I.del(e);
        },
        yt: function (e, t) {
            let n,
                i = I.get(e);
            if (null != i && i.loaded) {
                if (null == t) return f.tEg;
                let e = new AbortController();
                return (
                    !(async function (e, t, n) {
                        try {
                            await u.A.awaitOnline(n);
                        } catch {
                            return;
                        }
                        n.aborted || e(!1, t);
                    })(t, i, e.signal),
                    () => e.abort()
                );
            }
            null == i &&
                ((i = { url: e, loaded: !1, listeners: 0 }),
                I.set(e, i),
                (async function (e) {
                    let t,
                        n = new AbortController();
                    e.abortController = n;
                    let { signal: i } = n;
                    try {
                        t = await (0, d.A)(
                            () => {
                                var t;
                                return (
                                    (t = e.url),
                                    new Promise((e, n) => {
                                        let r = new Image();
                                        function a() {
                                            ((r.onload = null), (r.onerror = null), r.removeAttribute("src"));
                                        }
                                        ((r.onerror = () => {
                                            (i.removeEventListener("abort", a), n(Error("Image failed to load")));
                                        }),
                                            (r.onload = () => {
                                                (i.removeEventListener("abort", a), e(r));
                                            }),
                                            i.addEventListener("abort", a, { once: !0 }),
                                            (r.src = t));
                                    })
                                );
                            },
                            { maxAttempts: 6, jitter: !0, onUserChange: "ignore", signal: i },
                        );
                    } catch {
                        if (i.aborted) return;
                        t = null;
                    }
                    !(function (e, t) {
                        let { callbacks: n, url: i } = e,
                            r = null == t;
                        if (null == t) I.del(i);
                        else {
                            let { width: n, height: r } = t;
                            ((e = { url: i, loaded: !0, width: n, height: r }), I.set(i, e));
                        }
                        null != n && n.forEach((t) => t(r, e));
                    })(e, t);
                })(i));
            let r = i;
            ((r.listeners = (r.listeners ?? 0) + 1),
                null != t &&
                    ((n = t.bind(null)), null == r.callbacks && (r.callbacks = new Set()), r.callbacks.add(n)));
            let a = !1;
            return () => {
                !a &&
                    ((a = !0),
                    null != n && r.callbacks?.delete(n),
                    (r.listeners = (r.listeners ?? 1) - 1),
                    r.listeners > 0 || (r.abortController?.abort(), I.peek(r.url) === r && I.del(r.url)));
            };
        },
    },
);
