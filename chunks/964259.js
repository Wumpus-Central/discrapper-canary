a.d(l, { playgroundConfig: () => nM });
var t = {};
(a.r(t), a.d(t, { PhoenixToggleBurstAnimation: () => E }), a(323874), a(14289), a(35956));
var n = a(477900),
    o = a(582128),
    i = a(503698),
    r = a.n(i),
    s = a(621466),
    d = a(834730),
    u = a(844222),
    c = a(331322),
    p = a(43990),
    b = a(646514);
(a(134528), a(947204));
var m = a(941861);
function h(e) {
    var l;
    let a,
        t,
        { asset: n, width: o, height: i, aspectRatio: r, measured: s } = e,
        d = null != s && s.width > 0 && s.height > 0 ? { ratio: s.width / s.height, ...s } : void 0,
        u = "number" == typeof o ? o : void 0;
    if (null != o && null != i)
        return {
            style: { width: o, height: i },
            predicted: { ratio: null != u && "number" == typeof i && i > 0 ? u / i : void 0, width: u },
            measured: d,
        };
    let c =
            (Number.isFinite(
                (t =
                    (a = "string" == typeof (l = r) ? l.split("/").map(Number) : [l ?? 0 / 0]).length <= 2
                        ? a[0] / (a[1] ?? 1)
                        : 0 / 0),
            ) && t > 0
                ? t
                : void 0) ?? n.width / n.height,
        p = { width: "100%", aspectRatio: c };
    return (
        null != o ? (p = { width: o, aspectRatio: c }) : null != i && (p = { height: i, aspectRatio: c }),
        { style: p, predicted: { ratio: c, width: u ?? ("number" == typeof i ? i * c : void 0) }, measured: d }
    );
}
function y(e, l, a) {
    let t = l.width / l.height / e;
    return ("crop" === a ? t < 1 : t >= 1) ? 1 : t;
}
let f = {
    center: { x: 0.5, y: 0.5 },
    top: { x: 0.5, y: 0 },
    bottom: { x: 0.5, y: 1 },
    left: { x: 0, y: 0.5 },
    right: { x: 1, y: 0.5 },
    "top-left": { x: 0, y: 0 },
    "top-right": { x: 1, y: 0 },
    "bottom-left": { x: 0, y: 1 },
    "bottom-right": { x: 1, y: 1 },
};
function x(e, l, a) {
    return {
        left: a(e.left, l.width),
        top: a(e.top, l.height),
        right: a(e.right, l.width),
        bottom: a(e.bottom, l.height),
    };
}
function v(e, l) {
    function a(e) {
        return l ? `${e}%` : e;
    }
    return { left: a(e.left), top: a(e.top), width: a(e.right - e.left), height: a(e.bottom - e.top) };
}
let g = [480, 720, 1080, 1440];
function j(e, l) {
    switch (l) {
        case "webm":
            return e.webmUrl;
        case "mp4":
            return e.mp4Url;
        case "hevc":
            return e.hevcUrl;
    }
}
let V = { renderer: "poster" },
    C = { webm: "video/webm", mp4: "video/mp4", hevc: 'video/mp4; codecs="hvc1"' };
function S(e, l) {
    let a = l.filter((l) => null != j(e, l));
    return a.length > 0 ? { renderer: "video", formats: a } : null;
}
function w(e) {
    return (e.webpSizes?.length ?? 0) > 0 ? { renderer: "image", formats: ["webp"] } : null;
}
var k = a(963158);
function M(e) {
    var l, a, t, i, s, d, c;
    let p,
        {
            asset: b,
            width: M,
            height: I,
            aspectRatio: E,
            fit: T = "crop",
            anchor: A = b.anchor ?? "center",
            padColor: D = b.padColor ?? "transparent",
            autoPlay: N = !0,
            loop: L = !0,
            paused: R = !1,
            pauseWhenOffscreen: B = !0,
            onEnded: P,
            onLoad: z,
            onError: O,
            className: $,
            "aria-label": G,
            "aria-hidden": F,
        } = e,
        [q, H] = o.useState(null),
        _ = o.useRef(null),
        U = o.useContext(u.C).reducedMotion.enabled,
        W = (0, m.Cz)(B ? q : null),
        [X, Z] = o.useState(null),
        [Y, K] = o.useState(null),
        Q = o.useMemo(() => {
            var e;
            return (function (e, l) {
                let { maskedVideo: a = !1 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                if (e.hasAlpha)
                    switch (l) {
                        case "chromium":
                        case "firefox":
                            return S(e, ["webm"]) ?? V;
                        case "safari":
                        case "ios":
                            return S(e, ["hevc"]) ?? w(e) ?? V;
                        case "android":
                            var t;
                            return (
                                (a
                                    ? ((t = e),
                                      (t.maskedVideoSizes?.length ?? 0) > 0 ? { renderer: "masked-video" } : null)
                                    : null) ??
                                w(e) ??
                                V
                            );
                    }
                switch (l) {
                    case "ios":
                        return S(e, ["mp4"]) ?? V;
                    case "chromium":
                    case "firefox":
                    case "safari":
                    case "android":
                        return S(e, ["webm", "mp4"]) ?? V;
                }
            })(
                b,
                (e = navigator.userAgent).includes("Firefox/")
                    ? "firefox"
                    : e.includes("AppleWebKit/") && !/Chrom(?:e|ium)\//.test(e)
                      ? "safari"
                      : "chromium",
            );
        }, [b]),
        J = N && !R && W,
        [ee, el] = o.useState(void 0),
        ea = {
            asset: b,
            width: M,
            height: I,
            aspectRatio: E,
            fit: T,
            pixelRatio: window.devicePixelRatio,
            measured: ee,
        },
        et = (function (e) {
            var l, a, t, n, o, i;
            let r,
                s,
                d,
                u,
                c,
                p,
                { asset: b, fit: m, anchor: g, padColor: j, pixelRatio: V } = e,
                { style: C, predicted: S, measured: w } = h(e),
                k = w?.ratio ?? S.ratio,
                M = w?.width ?? S.width,
                I =
                    null == k
                        ? void 0
                        : ((l = (function (e, l, a, t) {
                              let n = y(e, l, a),
                                  o = (n * e * l.height) / l.width,
                                  { x: i, y: r } = f[t],
                                  s = (1 - n) * i,
                                  d = (1 - o) * r;
                              return { left: s, top: d, right: s + n, bottom: d + o };
                          })(k, b, m, g)),
                          (a = w),
                          (t = m),
                          (n = V),
                          (r = null == a),
                          (d = x(l, (s = a ?? { width: 100, height: 100 }), (e, l) => e * l)),
                          {
                              mediaRect: v(
                                  (u =
                                      r || "pad" !== t
                                          ? d
                                          : x(d, s, (e, l) => {
                                                var a, t, o;
                                                return (
                                                    (a = e),
                                                    (t = l),
                                                    a * (o = n) < 0.5
                                                        ? 0
                                                        : (t - a) * o < 0.5
                                                          ? t
                                                          : Math.round(a * o) / o
                                                );
                                            })),
                                  r,
                              ),
                              padRects: ((o = u),
                              (i = s),
                              (c = Math.max(o.top, 0)),
                              (p = Math.min(o.bottom, i.height)),
                              [
                                  { left: 0, top: 0, right: i.width, bottom: c },
                                  { left: 0, top: p, right: i.width, bottom: i.height },
                                  { left: 0, top: c, right: Math.max(o.left, 0), bottom: p },
                                  { left: Math.min(o.right, i.width), top: c, right: i.width, bottom: p },
                              ].filter((e) => e.right - e.left > 1e-6 && e.bottom - e.top > 1e-6)).map((e) => v(e, r)),
                          }),
                { x: E, y: T } = f[g];
            return {
                boxStyle: C,
                objectFitStyle: {
                    objectFit: "crop" === m ? "cover" : "contain",
                    objectPosition: `${100 * E}% ${100 * T}%`,
                },
                mediaRect: I?.mediaRect,
                padRects: "pad" === m && "transparent" !== j && null != I ? I.padRects : [],
                mediaPixelWidth: null == M || null == k ? void 0 : M * y(k, b, m),
            };
        })({ ...ea, anchor: A, padColor: D }),
        en = (function (e) {
            let { asset: l, fit: a, pixelRatio: t, canMeasure: n = !0, usePlainPoster: o = !1 } = e,
                { predicted: i, measured: r } = h(e),
                s = { url: l.posterUrl, isProxy: !1 };
            if (o) return s;
            if (null == r && n) return { url: void 0, isProxy: !1 };
            let d = r?.ratio ?? i.ratio,
                u = r?.width ?? i.width;
            if (null == d || null == u) return s;
            let c = (function (e, l) {
                let a = g.find((e) => e >= l);
                if (null == a || a >= e.width) return;
                let t = Math.round((a * e.height) / e.width);
                if (t < 1 || t > 4096) return;
                let n = new URLSearchParams({ width: String(a), height: String(t) });
                return `${e.posterUrl}${e.posterUrl.includes("?") ? "&" : "?"}${n}`;
            })(l, u * y(d, l, a) * t);
            return null == c ? s : { url: c, isProxy: !0 };
        })({ ...ea, canMeasure: "u" > typeof ResizeObserver, usePlainPoster: Y === b });
    ((l = q),
        (a = el),
        o.useEffect(() => {
            if (null == l || "u" < typeof ResizeObserver) return;
            let e = new ResizeObserver((e) => {
                let [l] = e,
                    { width: t, height: n } = l.contentRect;
                t <= 0 || n <= 0 || a((e) => (e?.width === t && e.height === n ? e : { width: t, height: n }));
            });
            return (e.observe(l), () => e.disconnect());
        }, [l, a]));
    let eo = {
            className: k.$_,
            style:
                ((t = et),
                "pad" !== T || null == t.mediaRect ? t.objectFitStyle : { ...t.mediaRect, objectFit: "cover" }),
        },
        ei = !0 === en.isProxy,
        er =
            ((i = Q.renderer),
            (s = U || X === b),
            (d = J),
            s || "poster" === i || ("image" === i && !d) ? "poster" : i);
    o.useEffect(() => {
        let e = _.current;
        null != e &&
            (J
                ? (async function (e) {
                      try {
                          await e.play();
                      } catch {}
                  })(e)
                : e.pause());
    }, [J, er]);
    let es = o.useCallback(() => {
            (Z(b), O?.());
        }, [b, O]),
        ed = o.useCallback(() => {
            ei ? K(b) : O?.();
        }, [b, ei, O, K]);
    if ("video" === er && "video" === Q.renderer)
        p = (0, n.jsx)("video", {
            ref: _,
            ...eo,
            poster: en.url,
            muted: !0,
            playsInline: !0,
            loop: L,
            preload: "auto",
            disablePictureInPicture: !0,
            onLoadedData: z,
            onEnded: P,
            onError: es,
            children: Q.formats.map((e, l) =>
                (0, n.jsx)(
                    "source",
                    { src: j(b, e), type: C[e], onError: l === Q.formats.length - 1 ? es : void 0 },
                    e,
                ),
            ),
        });
    else {
        let e = b.webpSizes ?? [],
            l =
                "image" === er
                    ? {
                          src: e.at(-1)?.url,
                          srcSet: e.map((e) => `${e.url} ${e.width}w`).join(", "),
                          sizes: null == (c = et.mediaPixelWidth) ? "100vw" : `${Math.ceil(c)}px`,
                          onError: es,
                      }
                    : { src: en.url, onError: ed };
        p = (0, n.jsx)("img", { ...eo, ...l, alt: "", draggable: !1, onLoad: z });
    }
    return (0, n.jsxs)("div", {
        ref: H,
        className: r()(k.kL, $),
        style: et.boxStyle,
        role: !0 === F ? void 0 : "img",
        "aria-label": G,
        "aria-hidden": F,
        children: [
            et.padRects.map((e) => {
                var l;
                return (0, n.jsx)(
                    "div",
                    {
                        role: "presentation",
                        className: k.eV,
                        style: { ...e, backgroundColor: "string" == typeof (l = D) ? l : l.css },
                    },
                    `${e.left},${e.top}`,
                );
            }),
            p,
        ],
    });
}
let I = {
    name: "PhoenixToggleBurst",
    width: 2800,
    height: 2800,
    duration: 0.5,
    hasAlpha: !0,
    posterUrl:
        "https://cdn.discordapp.com/assets/content/e7ec25932ca7f4bab1f93222046827a54aa114bf4e91a13f1acddb6ea3fa674a.png",
    webmUrl:
        "https://cdn.discordapp.com/assets/content/4f4a57d590b3c14bffcf1779c1967648f8b6a4c3ff00fa916f5f7cf729e7e31d.webm",
    webpSizes: [
        {
            url: "https://cdn.discordapp.com/assets/content/f4f3c19b6b9609c485c687cf8265d2feba5d6d79aabac345353113762d122341.webp",
            width: 480,
            height: 480,
        },
        {
            url: "https://cdn.discordapp.com/assets/content/87cb47a6442c695cd31fe92163e91ac33221b1c464de4624e2fef0caf3f37955.webp",
            width: 720,
            height: 720,
        },
        {
            url: "https://cdn.discordapp.com/assets/content/27b3bca6d36cc6aed34b12a3b3f55b0e8cf35559933c7dc328febe3a3a33a62f.webp",
            width: 1080,
            height: 1080,
        },
        {
            url: "https://cdn.discordapp.com/assets/content/b65eac8148b65ae6053ff45d4715a45b9d837e4e74ada015cd3fe3f903a5a019.webp",
            width: 1440,
            height: 1440,
        },
        {
            url: "https://cdn.discordapp.com/assets/content/a05ec3cadae9c8a0103bac963e109845130fbc74f8610d71f98cad84db4d0968.webp",
            width: 2800,
            height: 2800,
        },
    ],
    hevcUrl:
        "https://cdn.discordapp.com/assets/content/cf410807522024ddb1d0d5724ed37879d38da8949f2ecd9a227f9d968176afc4.mp4",
    maskedVideoSizes: [
        {
            url: "https://cdn.discordapp.com/assets/content/cf9bc99c2a5be91d0726dbea78714252e0ffbe147048cce238cd7472962a7fab.mp4",
            width: 480,
            height: 480,
        },
        {
            url: "https://cdn.discordapp.com/assets/content/a6b515aa644d1c1dadd825e4946c13b5ee5e9203e907b0090b74e80692fe58b1.mp4",
            width: 720,
            height: 720,
        },
    ],
};
function E(e) {
    return (0, n.jsx)(M, { ...e, asset: I });
}
E.asset = I;
var T = a(406117);
let A = "token",
    D = "asset-default",
    N = Object.values(t);
function L(e) {
    let { Animation: l, ...a } = e,
        { fit: t, autoPlay: i, loop: m, paused: h, pauseWhenOffscreen: y } = a,
        { asset: f } = l,
        x = a.anchor === D ? void 0 : a.anchor,
        v = (function (e) {
            if (e !== D) return e === A ? b.A.colors.BACKGROUND_BASE_LOW : e;
        })(a.padColor),
        g = o.useRef(null),
        [j, V] = o.useState(0),
        [C, S] = o.useState("");
    o.useEffect(() => {
        function e() {
            S(
                (function (e, l) {
                    let a = e?.firstElementChild;
                    if (!(0, s.vq)(a, HTMLElement)) return "Nothing rendered";
                    let { width: t, height: n } = a.getBoundingClientRect(),
                        o = `box ${Math.round(t)}\xd7${Math.round(n)} px`,
                        i = a.querySelector("video"),
                        r = a.querySelector("img"),
                        d = i?.currentSrc ?? (null == r ? "" : "" === r.currentSrc ? r.src : r.currentSrc);
                    if ("" === d) return `Loading \xb7 ${o}`;
                    let u = [
                        ["WebM video", l.webmUrl],
                        ["MP4 video", l.mp4Url],
                        ["HEVC video", l.hevcUrl],
                        ...(l.webpSizes ?? []).map((e) => [`${e.width}w animated WebP`, e.url]),
                    ].find((e) => {
                        let [, l] = e;
                        return null != l && new URL(l, window.location.href).href === d;
                    });
                    return `Showing ${u?.[0] ?? "poster"} \xb7 ${o}`;
                })(g.current, f),
            );
        }
        e();
        let l = window.setInterval(e, R);
        return () => window.clearInterval(l);
    }, [f]);
    let w = o.useContext(u.C),
        k = o.useMemo(
            () => ({
                ...w,
                reducedMotion: { ...w.reducedMotion, enabled: a.forceReducedMotion || w.reducedMotion.enabled },
            }),
            [w, a.forceReducedMotion],
        ),
        M = {
            width: P(a.width),
            height: P(a.height),
            aspectRatio: (function (e) {
                let l = e?.trim() ?? "";
                if ("" !== l) return l.includes("/") ? l : Number(l);
            })(a.aspectRatio),
        };
    return (0, n.jsxs)(c.B, {
        direction: "vertical",
        gap: 16,
        children: [
            (0, n.jsxs)(c.B, {
                direction: "horizontal",
                gap: 8,
                align: "center",
                children: [
                    (0, n.jsx)(p.$, {
                        text: "Restart",
                        variant: "secondary",
                        size: "sm",
                        onClick: () => V((e) => e + 1),
                    }),
                    (0, n.jsx)(d.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        children: "Drag the stage's corner to resize it.",
                    }),
                ],
            }),
            (0, n.jsx)("div", {
                ref: g,
                className: r()(T.dw, { [T.WY]: a.checkerboard }),
                style: { width: `${a.stageWidth}%`, height: P(a.stageHeight) },
                children: (0, n.jsx)(u.C.Provider, {
                    value: k,
                    children: (0, n.jsx)(
                        l,
                        {
                            ...M,
                            fit: t,
                            anchor: x,
                            padColor: v,
                            autoPlay: i,
                            loop: m,
                            paused: h,
                            pauseWhenOffscreen: y,
                            className: a.showBoxEdge ? T.H : void 0,
                            "aria-label": `${f.name} animation`,
                        },
                        j,
                    ),
                }),
            }),
            (0, n.jsx)(d.E, { variant: "body-sm/normal", color: "text-subtle", children: C }),
        ],
    });
}
let R = 250,
    B = {
        name: "Animated Asset",
        id: "animated-asset",
        component: function (e) {
            let l = N.find((l) => l.asset.name === e.assetName) ?? N[0];
            return null == l
                ? (0, n.jsx)(d.E, {
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children:
                          "No animated assets yet. They show up here once the asset pipeline has generated their components.",
                  })
                : (0, n.jsx)(L, { ...e, Animation: l });
        },
        controls: {
            assetName: {
                label: "Asset",
                hint: "The generated component for each asset in the manifest.",
                type: "select",
                defaultValue: N[0]?.asset.name ?? "",
                options: N.map((e) => {
                    let { asset: l } = e;
                    return { label: l.name, value: l.name };
                }),
            },
            width: {
                label: "Width",
                hint: "Pixels (320) or any CSS length (50%). Empty fills the parent.",
                type: "text",
                defaultValue: void 0,
            },
            height: {
                label: "Height",
                hint: "Pixels or any CSS length. Empty follows the ratio.",
                type: "text",
                defaultValue: void 0,
            },
            aspectRatio: {
                label: "Aspect ratio",
                hint: "A number (1.5) or a ratio (16/9).",
                type: "text",
                defaultValue: void 0,
            },
            fit: {
                label: "Fit",
                type: "select",
                defaultValue: "crop",
                options: [
                    { label: "Crop", value: "crop" },
                    { label: "Pad", value: "pad" },
                ],
            },
            anchor: {
                label: "Anchor",
                type: "select",
                hint: "Asset default uses the asset's meta.json, or center.",
                defaultValue: D,
                options: [
                    { label: "Asset default", value: D },
                    ...[
                        "center",
                        "top",
                        "bottom",
                        "left",
                        "right",
                        "top-left",
                        "top-right",
                        "bottom-left",
                        "bottom-right",
                    ].map((e) => ({ label: e, value: e })),
                ],
            },
            padColor: {
                label: "Pad colour",
                type: "select",
                hint: "Asset default uses the asset's meta.json, or transparent.",
                defaultValue: D,
                options: [
                    { label: "Asset default", value: D },
                    { label: "Transparent", value: "transparent" },
                    { label: "Opaque #RRGGBB", value: "#5865f2" },
                    { label: "Translucent #RRGGBBAA", value: "#5865f280" },
                    { label: "Token: background base low", value: A },
                ],
                isVisible: (e) => "pad" === e.fit,
            },
            autoPlay: { label: "Autoplay", type: "boolean", defaultValue: !0 },
            loop: { label: "Loop", type: "boolean", defaultValue: !0 },
            paused: { label: "Paused", type: "boolean", defaultValue: !1 },
            pauseWhenOffscreen: { label: "Pause when offscreen", type: "boolean", defaultValue: !0 },
            forceReducedMotion: {
                label: "Force reduced motion",
                hint: "Off follows your own reduced motion setting.",
                type: "boolean",
                defaultValue: !1,
            },
            stageWidth: { label: "Stage width (%)", type: "slider", defaultValue: 60, minValue: 10, maxValue: 100 },
            stageHeight: {
                label: "Stage height",
                hint: "Empty fits the asset. Needed for a % height.",
                type: "text",
                defaultValue: void 0,
            },
            checkerboard: { label: "Checkerboard", type: "boolean", defaultValue: !0 },
            showBoxEdge: { label: "Show box edge", type: "boolean", defaultValue: !0 },
        },
    };
function P(e) {
    let l = e?.trim() ?? "";
    if ("" !== l) return /^\d+(\.\d+)?$/.test(l) ? Number(l) : l;
}
var z = a(855986),
    O = a(287809),
    $ = a(97808),
    G = a(818348),
    F = a(778712);
let q = {
    id: "avatar",
    name: "Avatar",
    component: function (e) {
        let { size: l = F._3.SIZE_48, status: a, isVR: t = !1, isMobile: o = !1 } = e,
            { user: i } = (0, z.cf)([O.default], () => ({ user: O.default.getCurrentUser() })),
            r = Number(l.split("_")[1]);
        return (0, n.jsx)($.eu, {
            src: i?.getAvatarURL(void 0, r),
            size: l,
            "aria-label": "Sample User",
            status: a,
            isVR: t,
            isMobile: o,
        });
    },
    controls: {
        size: {
            type: "select",
            label: "Size",
            defaultValue: F._3.SIZE_48,
            options: Object.keys(F._3).map((e) => ({ label: e, value: F._3[e] })),
        },
        status: {
            type: "select",
            label: "Status",
            defaultValue: null,
            options: [{ label: "None", value: null }].concat(
                Object.keys(G.cl).map((e) => ({ label: e, value: G.cl[e] })),
            ),
        },
        isVR: { type: "boolean", label: "VR", defaultValue: !1 },
        isMobile: { type: "boolean", label: "Mobile", defaultValue: !1 },
    },
};
var H = a(812993),
    _ = a(782603),
    U = a(27232),
    W = a(933832),
    X = a(194261),
    Z = a(403581),
    Y = a(534514);
let K = Object.keys(H.EG),
    Q = [
        { label: "Round", value: "ROUND" },
        { label: "Round Left", value: "ROUND_LEFT" },
        { label: "Round Right", value: "ROUND_RIGHT" },
        { label: "Square", value: "SQUARE" },
    ],
    J = {
        bell: _.BellIcon,
        star: U.StarIcon,
        checkmark: W.CheckmarkLargeIcon,
        lock: X.LockIcon,
        nitro: Z.NitroWheelIcon,
    };
function ee(e) {
    return null != e && "" !== e ? e : void 0;
}
let el = {
        shape: { label: "Shape", type: "select", defaultValue: "ROUND", options: Q },
        color: { label: "Background color", type: "color", defaultValue: void 0 },
        disableColor: { label: "Disable background color", type: "boolean", defaultValue: !1 },
    },
    ea = {
        name: "NumberBadge",
        id: "number-badge",
        component: function (e) {
            let { count: l, shape: a, color: t, disableColor: o } = e;
            return (0, n.jsx)(H.hV, { count: l, shape: H.EG[a], color: ee(t), disableColor: o });
        },
        controls: { count: { label: "Count", type: "number", defaultValue: 5, minValue: 0 }, ...el },
    },
    et = {
        name: "IconBadge",
        id: "icon-badge",
        component: function (e) {
            let { icon: l, shape: a, color: t, disableColor: o } = e,
                i = J[l];
            return o
                ? (0, n.jsx)(H.fk, { icon: i, shape: H.EG[a], disableColor: !0, "aria-label": l })
                : (0, n.jsx)(H.fk, { icon: i, shape: H.EG[a], color: ee(t), "aria-label": l });
        },
        controls: {
            icon: {
                label: "Icon",
                type: "select",
                defaultValue: "bell",
                options: [
                    { label: "Bell", value: "bell" },
                    { label: "Star", value: "star" },
                    { label: "Checkmark", value: "checkmark" },
                    { label: "Lock", value: "lock" },
                    { label: "Nitro", value: "nitro" },
                ],
            },
            ...el,
        },
    },
    en = [1, 42, 999, 1500];
var eo = a(237528),
    ei = a(289049);
let er = {
        name: "Chip",
        id: "chip",
        component: eo.v,
        controls: {
            text: { label: "Text", type: "text", defaultValue: "New" },
            variant: {
                label: "Variant",
                type: "select",
                defaultValue: "grayLight",
                options: [
                    { label: "Blurple Light", value: "blurpleLight" },
                    { label: "Blurple Dark", value: "blurpleDark" },
                    { label: "Green Light", value: "greenLight" },
                    { label: "Green Dark", value: "greenDark" },
                    { label: "Orange Light", value: "orangeLight" },
                    { label: "Yellow Light", value: "yellowLight" },
                    { label: "Red Light", value: "redLight" },
                    { label: "Red Dark", value: "redDark" },
                    { label: "Gray Light", value: "grayLight" },
                    { label: "Gray Medium", value: "grayMedium" },
                    { label: "Gray Dark", value: "grayDark" },
                ],
            },
        },
    },
    es = [
        {
            lightness: "Light",
            variants: ["blurpleLight", "greenLight", "orangeLight", "yellowLight", "redLight", "grayLight"],
        },
        { lightness: "Medium", variants: ["grayMedium"] },
        { lightness: "Dark", variants: ["blurpleDark", "greenDark", "redDark", "grayDark"] },
    ];
var ed = a(993077),
    eu = a(235986),
    ec = a(244367),
    ep = a(742158),
    eb = a(503994);
ed.Z.Types;
function em(e) {
    let l,
        a,
        {
            type: t = ed.Z.Types.DANGER,
            imageData: o,
            button: i,
            className: s,
            iconClassName: d,
            title: u,
            body: c,
            style: p,
            align: b = eu.A.Align.START,
        } = e,
        m = eu.A.Direction.HORIZONTAL;
    if (null != o) {
        let { position: e, ...a } = o;
        ((l = (0, n.jsx)(eu.A.Child, {
            grow: 0,
            shrink: 0,
            children: (0, n.jsx)("img", { alt: "", className: r()(eb.Kk, d), ...a }),
        })),
            "right" === e && (m = eu.A.Direction.HORIZONTAL_REVERSE));
    } else null != i && (a = i);
    let h = !0;
    return (
        t === ed.Z.Types.PRIMARY && (h = !1),
        (0, n.jsx)(ed.Z, {
            className: r()(eb.RJ, s),
            type: t,
            style: p,
            children: (0, n.jsxs)(eu.A, {
                direction: m,
                align: b,
                children: [
                    l,
                    (0, n.jsxs)(eu.A.Child, {
                        children: [
                            null != u && "" !== u
                                ? (0, n.jsx)(ep.z, {
                                      "data-migration-pending": !0,
                                      className: r()(eb.$G, { [eb.vV]: h }),
                                      children: u,
                                  })
                                : null,
                            (0, n.jsx)(ec.a, {
                                "data-migration-pending": !0,
                                className: r()(eb.Vz, { [eb.vV]: h }),
                                children: c,
                            }),
                            a,
                        ],
                    }),
                ],
            }),
        })
    );
}
em.Types = ed.Z.Types;
let eh = {
    title: "Form Components",
    stories: [
        {
            id: "formnotice",
            name: "FormNotice",
            component: function (e) {
                let { type: l, title: a, body: t, hasButton: o } = e,
                    i = o ? (0, n.jsx)(p.$, { text: "Action" }) : void 0;
                return (0, n.jsx)(em, { "data-migration-pending": !0, type: l, title: a, body: t, button: i });
            },
            controls: {
                type: {
                    type: "select",
                    label: "Type",
                    defaultValue: ed.Z.Types.DANGER,
                    options: [
                        { label: "Primary", value: ed.Z.Types.PRIMARY },
                        { label: "Danger", value: ed.Z.Types.DANGER },
                        { label: "Warning", value: ed.Z.Types.WARNING },
                        { label: "Success", value: ed.Z.Types.SUCCESS },
                        { label: "Brand", value: ed.Z.Types.BRAND },
                        { label: "Custom", value: ed.Z.Types.CUSTOM },
                    ],
                },
                title: { type: "text", label: "Title", defaultValue: "Important Notice" },
                body: {
                    type: "text",
                    label: "Body",
                    defaultValue: "This is an important message that you should pay attention to.",
                },
                hasButton: { type: "boolean", label: "Has Button", defaultValue: !1 },
            },
        },
        {
            id: "formtitle",
            name: "FormTitle",
            component: function (e) {
                let { children: l, disabled: a, required: t, errorMessage: o } = e,
                    i = o?.trim() === "" ? void 0 : o;
                return (0, n.jsx)("div", {
                    style: { display: "flex", flexDirection: "column", gap: "16px" },
                    children: ["h1", "h2", "h3", "h4", "h5", "legend"].map((e) =>
                        (0, n.jsxs)(
                            "div",
                            {
                                style: { display: "flex", alignItems: "center", gap: "8px" },
                                children: [
                                    (0, n.jsxs)("code", {
                                        style: { minWidth: "60px", fontSize: "12px", color: "#666" },
                                        children: [e, ":"],
                                    }),
                                    (0, n.jsx)(ep.z, {
                                        "data-migration-pending": !0,
                                        tag: e,
                                        disabled: a,
                                        required: t,
                                        error: i,
                                        errorId: null != i ? `error-id-${e}` : void 0,
                                        children: l,
                                    }),
                                ],
                            },
                            e,
                        ),
                    ),
                });
            },
            controls: {
                children: { type: "text", label: "Title Text", defaultValue: "Form Title" },
                disabled: { type: "boolean", label: "Disabled", defaultValue: !1 },
                required: { type: "boolean", label: "Required", defaultValue: !1 },
                errorMessage: { type: "text", label: "Error Message", defaultValue: "" },
            },
        },
    ],
};
var ey = a(22231),
    ef = a(366605),
    ex = a(624479),
    ev = a(625903),
    eg = a(509434),
    ej = a(241326),
    eV = a(954040),
    eC = a(165862),
    eS = a(477782),
    ew = a(630271);
let ek = {
    title: "Menu",
    stories: [
        {
            name: "Menu",
            id: "menu",
            component: function (e) {
                let {
                        variant: l,
                        hideScroller: a,
                        showGroups: t,
                        showCheckboxItems: i,
                        showRadioItems: r,
                        showSwitchItems: s,
                        showSubmenus: d,
                        showIcons: u,
                        showShortcuts: c,
                        showSubtext: b,
                        showDisabledItems: m,
                        showColoredItems: h,
                        showLoading: y,
                        showTrailingIndicator: f,
                        dangerItemColor: x,
                    } = e,
                    [v, g] = o.useState(!0),
                    [j, V] = o.useState(!1),
                    [C, S] = o.useState("text"),
                    [w, k] = o.useState("cozy"),
                    [M, I] = o.useState(!0),
                    E = o.useRef(null);
                return (0, n.jsxs)("div", {
                    className: ew.k,
                    children: [
                        !M && (0, n.jsx)(p.$, { text: "Open Menu", onClick: () => I(!0) }),
                        (0, n.jsx)(eV.Y, {
                            renderPopout: (e) => {
                                let { closePopout: o } = e;
                                return (0, n.jsxs)(eC.W, {
                                    "data-menu-migrated": !0,
                                    navId: "menu-story",
                                    "aria-label": "Story Menu",
                                    variant: l,
                                    hideScroller: a,
                                    onClose: o,
                                    onSelect: () => {},
                                    children: [
                                        (0, n.jsx)(eS.Dr, {
                                            id: "edit",
                                            label: "Edit Message",
                                            icon: u ? ey.PencilIcon : void 0,
                                            leadingAccessory: u ? { type: "icon", icon: ey.PencilIcon } : void 0,
                                            shortcut: c ? "\u2318E" : void 0,
                                            action: () => {},
                                        }),
                                        (0, n.jsx)(eS.Dr, {
                                            id: "pin",
                                            label: "Pin Message",
                                            icon: u ? ef.PinIcon : void 0,
                                            leadingAccessory: u ? { type: "icon", icon: ef.PinIcon } : void 0,
                                            subtext: b ? "Pin this message to the channel" : void 0,
                                            badge: "beta",
                                            loading: y,
                                            action: () => {},
                                        }),
                                        (0, n.jsx)(eS.Dr, {
                                            id: "copy",
                                            label: "Copy Message Link",
                                            icon: u ? ex.CopyIcon : void 0,
                                            leadingAccessory: u ? { type: "icon", icon: ex.CopyIcon } : void 0,
                                            badge: "new",
                                            action: () => {},
                                        }),
                                        m &&
                                            (0, n.jsx)(eS.Dr, {
                                                id: "disabled",
                                                label: "Disabled Item",
                                                icon: u ? ev.SettingsIcon : void 0,
                                                leadingAccessory: u ? { type: "icon", icon: ev.SettingsIcon } : void 0,
                                                disabled: !0,
                                                action: () => {},
                                            }),
                                        h &&
                                            (0, n.jsxs)(n.Fragment, {
                                                children: [
                                                    (0, n.jsx)(eS.bX, {}),
                                                    (0, n.jsx)(eS.Dr, {
                                                        id: "brand-item",
                                                        label: "Brand Item",
                                                        color: "brand",
                                                        trailingIndicator: f
                                                            ? { type: "icon", icon: eg.LinkExternalSmallIcon }
                                                            : void 0,
                                                        action: () => {},
                                                    }),
                                                    (0, n.jsx)(eS.Dr, {
                                                        id: "premium-item",
                                                        label: "Premium Item",
                                                        color: "premium",
                                                        icon: u ? ev.SettingsIcon : void 0,
                                                        leadingAccessory: u
                                                            ? { type: "icon", icon: ev.SettingsIcon }
                                                            : void 0,
                                                        action: () => {},
                                                    }),
                                                    (0, n.jsx)(eS.Dr, {
                                                        id: "success-item",
                                                        label: "Success Item",
                                                        color: "success",
                                                        icon: u ? ev.SettingsIcon : void 0,
                                                        leadingAccessory: u
                                                            ? { type: "icon", icon: ev.SettingsIcon }
                                                            : void 0,
                                                        action: () => {},
                                                    }),
                                                ],
                                            }),
                                        d &&
                                            (0, n.jsxs)(n.Fragment, {
                                                children: [
                                                    (0, n.jsx)(eS.bX, {}),
                                                    (0, n.jsxs)(eS.Dr, {
                                                        id: "submenu",
                                                        label: "More Options",
                                                        icon: u ? ev.SettingsIcon : void 0,
                                                        children: [
                                                            (0, n.jsx)(eS.Dr, {
                                                                id: "submenu-1",
                                                                label: "Submenu Item 1",
                                                                action: () => {},
                                                            }),
                                                            (0, n.jsx)(eS.Dr, {
                                                                id: "submenu-2",
                                                                label: "Submenu Item 2",
                                                                action: () => {},
                                                            }),
                                                            (0, n.jsx)(eS.Dr, {
                                                                id: "submenu-3",
                                                                label: "Submenu Item 3",
                                                                action: () => {},
                                                            }),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                        i &&
                                            (0, n.jsxs)(n.Fragment, {
                                                children: [
                                                    (0, n.jsx)(eS.bX, {}),
                                                    (0, n.jsx)(eS.sL, {
                                                        id: "notifications",
                                                        label: "Enable Notifications Enable Notifications Enable Notifications",
                                                        checked: v,
                                                        action: () => g(!v),
                                                    }),
                                                    (0, n.jsx)(eS.sL, {
                                                        id: "mute",
                                                        label: "Mute Channel",
                                                        checked: j,
                                                        action: () => V(!j),
                                                    }),
                                                ],
                                            }),
                                        s &&
                                            (0, n.jsxs)(n.Fragment, {
                                                children: [
                                                    (0, n.jsx)(eS.bX, {}),
                                                    (0, n.jsx)(eS.fP, {
                                                        id: "switch-notifications",
                                                        label: "Push Notifications",
                                                        checked: v,
                                                        action: () => g(!v),
                                                    }),
                                                ],
                                            }),
                                        r &&
                                            (0, n.jsxs)(n.Fragment, {
                                                children: [
                                                    (0, n.jsx)(eS.bX, {}),
                                                    (0, n.jsxs)(eS.rX, {
                                                        label: "Channel Type",
                                                        children: [
                                                            (0, n.jsx)(eS.iD, {
                                                                id: "radio-text",
                                                                group: "channel-type",
                                                                label: "Text Channel Text Channel Text Channel Text Channel Text Channel Text Channel ",
                                                                checked: "text" === C,
                                                                action: () => S("text"),
                                                            }),
                                                            (0, n.jsx)(eS.iD, {
                                                                id: "radio-voice",
                                                                group: "channel-type",
                                                                label: "Voice Channel",
                                                                checked: "voice" === C,
                                                                action: () => S("voice"),
                                                            }),
                                                        ],
                                                    }),
                                                    (0, n.jsx)(eS.bX, {}),
                                                    (0, n.jsxs)(eS.rX, {
                                                        label: "View Mode",
                                                        children: [
                                                            (0, n.jsx)(eS.iD, {
                                                                id: "radio-cozy",
                                                                group: "view-mode",
                                                                label: "Cozy",
                                                                checked: "cozy" === w,
                                                                action: () => k("cozy"),
                                                            }),
                                                            (0, n.jsx)(eS.iD, {
                                                                id: "radio-compact",
                                                                group: "view-mode",
                                                                label: "Compact",
                                                                checked: "compact" === w,
                                                                action: () => k("compact"),
                                                            }),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                        t &&
                                            (0, n.jsxs)(n.Fragment, {
                                                children: [
                                                    (0, n.jsx)(eS.bX, {}),
                                                    (0, n.jsxs)(eS.rX, {
                                                        label: "Grouped Items",
                                                        children: [
                                                            (0, n.jsx)(eS.Dr, {
                                                                id: "group-1",
                                                                label: "Group Item 1",
                                                                action: () => {},
                                                            }),
                                                            (0, n.jsx)(eS.Dr, {
                                                                id: "group-2",
                                                                label: "Group Item 2",
                                                                action: () => {},
                                                            }),
                                                            (0, n.jsx)(eS.Dr, {
                                                                id: "group-3",
                                                                label: "Group Item 3",
                                                                action: () => {},
                                                            }),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                        (0, n.jsx)(eS.bX, {}),
                                        (0, n.jsx)(eS.Dr, {
                                            id: "delete",
                                            label: "Delete Message",
                                            color: x,
                                            icon: u ? ej.TrashIcon : void 0,
                                            action: () => {},
                                        }),
                                    ],
                                });
                            },
                            position: "bottom",
                            align: "center",
                            shouldShow: !0,
                            targetElementRef: E,
                            onRequestClose: () => I(!1),
                            children: () =>
                                (0, n.jsx)("div", {
                                    ref: E,
                                    style: { width: 1, height: 1, opacity: 0, pointerEvents: "none" },
                                }),
                        }),
                    ],
                });
            },
            controls: {
                variant: {
                    type: "select",
                    label: "Variant",
                    defaultValue: "flexible",
                    options: [
                        { label: "Fixed", value: "fixed" },
                        { label: "Flexible", value: "flexible" },
                    ],
                },
                hideScroller: { type: "boolean", label: "Hide Scroller", defaultValue: !1 },
                showGroups: { type: "boolean", label: "Show Groups", defaultValue: !0 },
                showCheckboxItems: { type: "boolean", label: "Show Checkbox Items", defaultValue: !0 },
                showRadioItems: { type: "boolean", label: "Show Radio Items", defaultValue: !0 },
                showSwitchItems: { type: "boolean", label: "Show Switch Items", defaultValue: !0 },
                showSubmenus: { type: "boolean", label: "Show Submenus", defaultValue: !0 },
                showIcons: { type: "boolean", label: "Show Icons", defaultValue: !0 },
                showShortcuts: { type: "boolean", label: "Show Shortcuts", defaultValue: !0 },
                showSubtext: { type: "boolean", label: "Show Subtext", defaultValue: !1 },
                showDisabledItems: { type: "boolean", label: "Show Disabled Items", defaultValue: !0 },
                showColoredItems: { type: "boolean", label: "Show Colored Items", defaultValue: !0 },
                showLoading: { type: "boolean", label: "Show Loading", defaultValue: !1 },
                showTrailingIndicator: { type: "boolean", label: "Show Trailing Indicator", defaultValue: !1 },
                dangerItemColor: {
                    type: "select",
                    label: "Danger Item Color",
                    defaultValue: "danger",
                    options: [
                        { label: "Default", value: "default" },
                        { label: "Brand", value: "brand" },
                        { label: "Danger", value: "danger" },
                        { label: "Premium", value: "premium" },
                        { label: "Premium Gradient", value: "premium-gradient" },
                        { label: "Success", value: "success" },
                    ],
                },
            },
        },
    ],
};
var eM = a(417098),
    eI = a(652215);
let eE = Object.keys(eM.Hv);
function eT(e) {
    return e
        .toLowerCase()
        .split("_")
        .map((e) => e.charAt(0).toUpperCase() + e.slice(1))
        .join(" ");
}
let eA = eI.kqX.LAUNCH_GAME_FAILURE,
    eD = {
        name: "Notice",
        id: "notice",
        component: function (e) {
            let {
                    message: l,
                    color: a,
                    actions: t,
                    actionLabel: o,
                    minorButtons: i,
                    dismissible: r,
                    customBackground: s,
                    customText: d,
                } = e,
                u = "CUSTOM" === a,
                c = {};
            return (
                u && null != s && "" !== s && (c.backgroundColor = s),
                u && null != d && "" !== d && (c.color = d),
                (0, n.jsxs)(eM.$T, {
                    color: eM.Hv[a],
                    style: Object.keys(c).length > 0 ? c : null,
                    children: [
                        l,
                        "cta" === t || "ctaWithSecondary" === t
                            ? (0, n.jsx)(eM.Z_, { noticeType: eA, minor: i, children: o })
                            : null,
                        "ctaWithSecondary" === t ? (0, n.jsx)(eM.zr, { minor: i, children: "Maybe later" }) : null,
                        "link" === t
                            ? (0, n.jsx)(eM.eC, { noticeType: eA, href: "https://support.discord.com", children: o })
                            : null,
                        r ? (0, n.jsx)(eM.PM, { noticeType: eA, onClick: () => {} }) : null,
                    ],
                })
            );
        },
        controls: {
            color: {
                label: "Color",
                type: "select",
                defaultValue: "BRAND",
                options: eE.map((e) => ({ label: eT(e), value: e })),
            },
            message: {
                label: "Message",
                type: "text",
                defaultValue: "This is a notice message with important information.",
            },
            actions: {
                label: "Actions",
                type: "select",
                defaultValue: "none",
                options: [
                    { label: "None", value: "none" },
                    { label: "Primary button", value: "cta" },
                    { label: "Primary + secondary buttons", value: "ctaWithSecondary" },
                    { label: "Link", value: "link" },
                ],
            },
            actionLabel: { label: "Action label", type: "text", defaultValue: "Upgrade" },
            minorButtons: { label: 'Use smaller "minor" buttons', type: "boolean", defaultValue: !1 },
            dismissible: { label: "Show close button", type: "boolean", defaultValue: !1 },
            customBackground: { label: "Background (Custom color only)", type: "color", defaultValue: void 0 },
            customText: { label: "Text color (Custom color only)", type: "color", defaultValue: void 0 },
        },
    };
var eN = a(205513);
let eL = {
    title: "Slider",
    stories: [
        {
            id: "slider",
            name: "Slider",
            component: function (e) {
                let {
                        minValue: l,
                        maxValue: a,
                        initialValue: t,
                        markerCount: o,
                        stickToMarkers: i,
                        disabled: r,
                        equidistant: s,
                        label: d,
                        description: u,
                    } = e,
                    c = o > 0 ? Array.from({ length: o }, (e, t) => Math.floor(l + (t / (o - 1)) * (a - l))) : void 0;
                return (0, n.jsx)(
                    eN.G,
                    {
                        label: d,
                        description: u,
                        layout: "horizontal-responsive",
                        minValue: l,
                        maxValue: a,
                        initialValue: t,
                        markers: c,
                        stickToMarkers: i,
                        disabled: r,
                        equidistant: s,
                    },
                    o,
                );
            },
            controls: {
                label: { type: "text", label: "Label", defaultValue: "This is a slider" },
                description: {
                    type: "text",
                    label: "Description",
                    defaultValue: "This is a description of the slider",
                },
                minValue: { type: "number", label: "Min Value", defaultValue: 0 },
                maxValue: { type: "number", label: "Max Value", defaultValue: 100 },
                initialValue: { type: "number", label: "Initial Value", defaultValue: 50 },
                markerCount: { type: "number", label: "Marker Count", minValue: 3, defaultValue: 3 },
                stickToMarkers: { type: "boolean", label: "Stick to Markers", defaultValue: !1 },
                disabled: { type: "boolean", label: "Disabled", defaultValue: !1 },
                equidistant: { type: "boolean", label: "Equidistant", defaultValue: !1 },
            },
        },
    ],
};
var eR = a(682163),
    eB = a(71393),
    eP = a(342952),
    ez = a(692617);
let eO = {
        id: "stacked-avatars",
        name: "StackedAvatars",
        component: function (e) {
            let { size: l = F._3.SIZE_24, maxUsers: a = 3, hideOverflowCount: t = !1 } = e,
                { users: o } = (0, z.cf)([O.default], () => ({
                    users: Object.values(O.default.getUsers()).slice(0, 10),
                }));
            return 0 === o.length ? null : (0, n.jsx)(eP.I, { users: o, maxUsers: a, size: l, hideOverflowCount: t });
        },
        controls: {
            size: {
                type: "select",
                label: "Size",
                defaultValue: F._3.SIZE_24,
                options: [
                    { label: "SIZE_16", value: F._3.SIZE_16 },
                    { label: "SIZE_20", value: F._3.SIZE_20 },
                    { label: "SIZE_24", value: F._3.SIZE_24 },
                ],
            },
            maxUsers: { type: "number", label: "Max Users", defaultValue: 3, minValue: 1 },
            hideOverflowCount: { type: "boolean", label: "Hide Overflow Count", defaultValue: !1 },
        },
    },
    e$ = {
        id: "stacked-guild-icons",
        name: "StackedGuildIcons",
        component: function (e) {
            let {
                    size: l = eR.Ay.Sizes.SMALLER,
                    maxGuilds: a = 3,
                    hideOverflowCount: t = !1,
                    disableGuildNameTooltip: o = !1,
                } = e,
                { guilds: i } = (0, z.cf)([eB.A], () => ({ guilds: eB.A.getGuildsArray().slice(0, 10) }));
            return 0 === i.length
                ? null
                : (0, n.jsx)(ez.A, {
                      guilds: i,
                      maxGuilds: a,
                      size: l,
                      hideOverflowCount: t,
                      disableGuildNameTooltip: o,
                  });
        },
        controls: {
            size: {
                type: "select",
                label: "Size",
                defaultValue: eR.Ay.Sizes.SMALLER,
                options: [
                    { label: "SMOL", value: eR.Ay.Sizes.SMOL },
                    { label: "MINI", value: eR.Ay.Sizes.MINI },
                    { label: "SMALLER", value: eR.Ay.Sizes.SMALLER },
                ],
            },
            maxGuilds: { type: "number", label: "Max Guilds", defaultValue: 3, minValue: 1 },
            hideOverflowCount: { type: "boolean", label: "Hide Overflow Count", defaultValue: !1 },
            disableGuildNameTooltip: { type: "boolean", label: "Disable Guild Name Tooltip", defaultValue: !1 },
        },
    };
var eG = a(761508);
let eF = {
    title: "TabBar",
    stories: [
        {
            id: "tabbar",
            name: "TabBar",
            component: function (e) {
                let { look: l, type: a, tabCount: t } = e,
                    [i, r] = o.useState("tab1"),
                    s = Array.from({ length: t }, (e, l) => ({ id: `tab${l + 1}`, name: `Tab ${l + 1}` }));
                return (0, n.jsx)(eG.V, {
                    type: a,
                    look: l,
                    selectedItem: i,
                    onItemSelect: r,
                    children: s.map((e) => (0, n.jsx)(eG.V.Item, { id: e.id, children: e.name }, e.id)),
                });
            },
            controls: {
                look: {
                    type: "select",
                    label: "Look",
                    defaultValue: "brand",
                    options: [
                        { label: "Brand", value: "brand" },
                        { label: "Grey", value: "grey" },
                        { label: "Custom", value: "custom" },
                    ],
                },
                type: {
                    type: "select",
                    label: "Type",
                    defaultValue: "top",
                    options: [
                        { label: "Top", value: "top" },
                        { label: "Side", value: "side" },
                        { label: "Top Pill", value: "top-pill" },
                    ],
                },
                tabCount: { type: "number", label: "Number of Tabs", defaultValue: 3 },
            },
        },
    ],
};
var eq = a(444550),
    eH = a(843282);
let e_ = [
        { value: "red", label: "Red" },
        { value: "green", label: "Green" },
        { value: "blue", label: "Blue" },
        { value: "yellow", label: "Yellow" },
        { value: "purple", label: "Purple" },
        { value: "orange", label: "Orange" },
        { value: "pink", label: "Pink" },
        { value: "brown", label: "Brown" },
    ],
    eU = {
        id: "select",
        name: "Select",
        component: function (e) {
            let {
                    label: l,
                    description: a,
                    isDisabled: t,
                    isProcessing: i,
                    placeholder: r,
                    maxVisibleItems: s,
                    clearable: d,
                    closeOnSelect: u,
                    popoutPosition: c,
                    variant: p,
                } = e,
                [b, m] = o.useState("blue");
            return (0, n.jsx)(eH.Te, {
                variant: p,
                label: l,
                description: a,
                value: b,
                onChange: m,
                options: e_,
                placeholder: r,
                isDisabled: t,
                isProcessing: i,
                maxVisibleItems: s,
                clearable: d,
                closeOnSelect: u,
                popoutPosition: c,
            });
        },
        controls: {
            label: { type: "text", label: "Label", defaultValue: "Color" },
            description: { type: "text", label: "Description", defaultValue: "Choose a color" },
            placeholder: { type: "text", label: "Placeholder", defaultValue: "Choose a color" },
            variant: {
                type: "select",
                label: "Variant",
                defaultValue: "filled",
                options: [
                    { label: "Filled", value: "filled" },
                    { label: "Text Only", value: "text-only" },
                ],
            },
            isDisabled: { type: "boolean", label: "Disabled", defaultValue: !1 },
            isProcessing: { type: "boolean", label: "Processing", defaultValue: !1 },
            clearable: { type: "boolean", label: "Clearable", defaultValue: !0 },
            closeOnSelect: { type: "boolean", label: "Close On Select", defaultValue: !0 },
            maxVisibleItems: { type: "number", label: "Max Visible Items", defaultValue: 5 },
            popoutPosition: {
                type: "select",
                label: "Popout Position",
                defaultValue: "bottom",
                options: [
                    { label: "Bottom", value: "bottom" },
                    { label: "Top", value: "top" },
                    { label: "Center", value: "center" },
                    { label: "Left", value: "left" },
                    { label: "Right", value: "right" },
                    { label: "Window Center", value: "window_center" },
                ],
            },
        },
    },
    eW = {
        id: "searchable-select",
        name: "Searchable Select",
        component: function (e) {
            let {
                    placeholder: l,
                    isDisabled: a,
                    isProcessing: t,
                    clearable: i,
                    closeOnSelect: r,
                    clearQueryOnSelect: s,
                    filter: d,
                    ...u
                } = e,
                [p, b] = o.useState("blue"),
                [m, h] = o.useState(["blue"]);
            return (0, n.jsxs)(c.B, {
                gap: 24,
                children: [
                    (0, n.jsx)(eq.p, {
                        ...u,
                        value: p,
                        onChange: b,
                        options: e_,
                        placeholder: l,
                        isDisabled: a,
                        isProcessing: t,
                        clearable: i,
                        clearQueryOnSelect: s,
                        filter: d,
                    }),
                    (0, n.jsx)(eq.p, {
                        ...u,
                        multi: !0,
                        value: m,
                        onChange: h,
                        options: e_,
                        placeholder: l,
                        isDisabled: a,
                        isProcessing: t,
                        clearable: i,
                        closeOnSelect: r,
                        clearQueryOnSelect: s,
                        filter: d,
                    }),
                ],
            });
        },
        controls: {
            ...eU.controls,
            placeholder: { type: "text", label: "Placeholder", defaultValue: "Search for a color" },
            isDisabled: { type: "boolean", label: "Disabled", defaultValue: !1 },
            isProcessing: { type: "boolean", label: "Processing", defaultValue: !1 },
            clearable: { type: "boolean", label: "Clearable", defaultValue: !0 },
            closeOnSelect: { type: "boolean", label: "Close On Select", defaultValue: !0 },
            clearQueryOnSelect: { type: "boolean", label: "Clear Query On Select", defaultValue: !1 },
            filter: { type: "boolean", label: "Filter", defaultValue: !0 },
        },
    };
var eX = a(95477),
    eZ = a(582306),
    eY = a(201895);
let eK = [
        { value: "red", label: "Red" },
        { value: "green", label: "Green" },
        { value: "blue", label: "Blue" },
        { value: "yellow", label: "Yellow" },
        { value: "purple", label: "Purple" },
        { value: "orange", label: "Orange" },
        { value: "pink", label: "Pink" },
        { value: "brown", label: "Brown" },
    ],
    eQ = {
        id: "void",
        name: "Void",
        deprecationNotice: "Void is deprecated. Use Mana instead.",
        groups: [
            { title: "Select", stories: [eU, eW] },
            eL,
            eF,
            { title: "Avatar", stories: [q] },
            {
                title: "Badges",
                stories: [
                    ea,
                    et,
                    {
                        name: "All Badges",
                        id: "badges-all",
                        component: function () {
                            return (0, n.jsx)(c.B, {
                                gap: 16,
                                children: K.map((e) => {
                                    let l = H.EG[e],
                                        a = Q.find((l) => l.value === e)?.label ?? e;
                                    return (0, n.jsxs)(
                                        c.B,
                                        {
                                            gap: 8,
                                            children: [
                                                (0, n.jsx)(Y.D, { variant: "heading-xs/semibold", children: a }),
                                                (0, n.jsxs)(c.B, {
                                                    direction: "horizontal",
                                                    gap: 8,
                                                    align: "center",
                                                    children: [
                                                        en.map((e) => (0, n.jsx)(H.hV, { count: e, shape: l }, e)),
                                                        (0, n.jsx)(H.fk, {
                                                            icon: _.BellIcon,
                                                            shape: l,
                                                            "aria-label": "bell",
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        },
                                        e,
                                    );
                                }),
                            });
                        },
                    },
                ],
            },
            {
                title: "Chip",
                stories: [
                    er,
                    {
                        name: "All Variants",
                        id: "chip-all-variants",
                        component: function () {
                            return (0, n.jsx)("div", {
                                className: ei.lx,
                                children: es.map((e) => {
                                    let { lightness: l, variants: a } = e;
                                    return (0, n.jsxs)(
                                        "div",
                                        {
                                            className: ei.uW,
                                            children: [
                                                (0, n.jsx)("h3", { className: ei.Gf, children: l }),
                                                (0, n.jsx)("div", {
                                                    className: ei.f2,
                                                    children: a.map((e) =>
                                                        (0, n.jsx)(eo.v, { text: e.replace(l, ""), variant: e }, e),
                                                    ),
                                                }),
                                            ],
                                        },
                                        l,
                                    );
                                }),
                            });
                        },
                    },
                ],
            },
            {
                title: "Notice",
                stories: [
                    eD,
                    {
                        name: "All Colors",
                        id: "notice-colors",
                        component: function (e) {
                            let { message: l } = e;
                            return (0, n.jsx)(c.B, {
                                gap: 8,
                                children: eE.map((e) =>
                                    (0, n.jsx)(eM.$T, { color: eM.Hv[e], children: `${eT(e)}: ${l}` }, e),
                                ),
                            });
                        },
                        controls: {
                            message: { label: "Message", type: "text", defaultValue: "This is a notice message." },
                        },
                    },
                ],
            },
            {
                title: "VoidInputs",
                stories: [
                    {
                        name: "VoidInputs",
                        id: "void-inputs",
                        component: function (e) {
                            let { disabled: l, placeholder: a } = e,
                                [t, i] = o.useState(void 0),
                                [r, s] = o.useState(void 0),
                                [d, u] = o.useState(void 0);
                            return (0, n.jsxs)(c.B, {
                                gap: 8,
                                children: [
                                    (0, n.jsx)(eH.Te, {
                                        value: t,
                                        onChange: i,
                                        options: eK,
                                        placeholder: a,
                                        isDisabled: l,
                                    }),
                                    (0, n.jsx)(eX.k, { placeholder: a, disabled: l }),
                                    (0, n.jsx)(eq.p, {
                                        value: t,
                                        onChange: i,
                                        options: eK,
                                        placeholder: a,
                                        isDisabled: l,
                                    }),
                                    (0, n.jsx)(eZ.J, { onSelect: s, value: r, disabled: l }),
                                    (0, n.jsx)(eY.c, { onChange: u, value: d, disabled: l }),
                                ],
                            });
                        },
                        controls: {
                            disabled: { type: "boolean", label: "Disabled", defaultValue: !1 },
                            placeholder: { type: "text", label: "Placeholder", defaultValue: "Placeholder" },
                        },
                    },
                ],
            },
            eh,
            ek,
            { title: "Stacked Avatars", stories: [eO] },
            { title: "Stacked Guild Icons", stories: [e$] },
        ],
    };
var eJ = a(825860),
    e0 = a(175841),
    e1 = a(406810),
    e2 = a(278416),
    e4 = a(260981),
    e3 = a(540418),
    e5 = a(907085),
    e8 = a(179820),
    e6 = a(805251);
let e7 = {
        none: void 0,
        CircleCheckIcon: a(628284).CircleCheckIcon,
        StarIcon: U.StarIcon,
        FireIcon: eJ.FireIcon,
        SparklesIcon: e0.SparklesIcon,
        ClockIcon: e1.ClockIcon,
    },
    e9 = {
        none: void 0,
        StarIcon: U.StarIcon,
        FireIcon: eJ.FireIcon,
        SparklesIcon: e0.SparklesIcon,
        ClockIcon: e1.ClockIcon,
        LockIcon: X.LockIcon,
        TagIcon: e2.TagIcon,
        ExperimentalCommonIcon: e4.ExperimentalCommonIcon,
        ExperimentalRareIcon: e3.ExperimentalRareIcon,
        ExperimentalEpicIcon: e5.ExperimentalEpicIcon,
        ExperimentalMythicIcon: e8.ExperimentalMythicIcon,
    },
    le = {
        title: "Badges",
        stories: [
            {
                name: "Badge",
                id: "badge",
                component: function (e) {
                    let { type: l, customText: a, variant: t, iconName: o } = e,
                        i = null != o && "" !== o && "none" !== o ? e9[o] : void 0;
                    return (0, n.jsx)(e6.E, {
                        type: "custom" === l && null != a && "" !== a ? { text: a } : l,
                        variant: t,
                        icon: i,
                    });
                },
                docs: "https://design.discord.tools/components/web/badge",
                controls: {
                    type: {
                        label: "Type",
                        type: "select",
                        defaultValue: "new",
                        options: [
                            { label: "New", value: "new" },
                            { label: "Beta", value: "beta" },
                            { label: "Early Access", value: "early_access" },
                            { label: "Free Trial", value: "free_trial" },
                            { label: "Custom Text", value: "custom" },
                        ],
                    },
                    customText: { label: "Custom Text", type: "text", defaultValue: "Custom" },
                    variant: {
                        label: "Variant",
                        type: "select",
                        defaultValue: "secondary",
                        options: [
                            { label: "Secondary", value: "secondary" },
                            { label: "Primary", value: "primary" },
                            { label: "Expressive", value: "expressive" },
                            { label: "Warning", value: "warning" },
                            { label: "Critical", value: "critical" },
                            { label: "Success", value: "success" },
                            { label: "Notification", value: "notification" },
                            { label: "Premium", value: "premium" },
                            { label: "Inverted", value: "inverted" },
                            { label: "Rarity \u2014 Common", value: "rarity-common" },
                            { label: "Rarity \u2014 Rare", value: "rarity-rare" },
                            { label: "Rarity \u2014 Epic", value: "rarity-epic" },
                            { label: "Rarity \u2014 Mythic", value: "rarity-mythic" },
                        ],
                    },
                    iconName: {
                        label: "Icon",
                        type: "select",
                        defaultValue: "none",
                        options: [
                            { label: "None", value: "none" },
                            { label: "Star", value: "StarIcon" },
                            { label: "Fire", value: "FireIcon" },
                            { label: "Sparkles", value: "SparklesIcon" },
                            { label: "Clock", value: "ClockIcon" },
                            { label: "Lock", value: "LockIcon" },
                            { label: "Tag", value: "TagIcon" },
                            { label: "Rarity \u2014 Common", value: "ExperimentalCommonIcon" },
                            { label: "Rarity \u2014 Rare", value: "ExperimentalRareIcon" },
                            { label: "Rarity \u2014 Epic", value: "ExperimentalEpicIcon" },
                            { label: "Rarity \u2014 Mythic", value: "ExperimentalMythicIcon" },
                        ],
                    },
                },
            },
            {
                name: "Chip",
                id: "chip",
                component: function (e) {
                    let { text: l, variant: a, iconName: t } = e,
                        o = "" !== t && "none" !== t ? e7[t] : void 0;
                    return (0, n.jsx)(eo.v, { text: l, variant: a, icon: o });
                },
                docs: "https://design.discord.tools/components/web/chip",
                controls: {
                    text: { label: "Text", type: "text", defaultValue: "Active" },
                    variant: {
                        label: "Variant",
                        type: "select",
                        defaultValue: "grayLight",
                        options: [
                            { label: "Blurple \u2014 Light", value: "blurpleLight" },
                            { label: "Blurple \u2014 Dark", value: "blurpleDark" },
                            { label: "Green \u2014 Light", value: "greenLight" },
                            { label: "Green \u2014 Dark", value: "greenDark" },
                            { label: "Orange \u2014 Light", value: "orangeLight" },
                            { label: "Yellow \u2014 Light", value: "yellowLight" },
                            { label: "Red \u2014 Light", value: "redLight" },
                            { label: "Red \u2014 Dark", value: "redDark" },
                            { label: "Gray \u2014 Light", value: "grayLight" },
                            { label: "Gray \u2014 Medium", value: "grayMedium" },
                            { label: "Gray \u2014 Dark", value: "grayDark" },
                        ],
                    },
                    iconName: {
                        label: "Icon",
                        type: "select",
                        defaultValue: "none",
                        options: [
                            { label: "None", value: "none" },
                            { label: "Circle Check", value: "CircleCheckIcon" },
                            { label: "Star", value: "StarIcon" },
                            { label: "Fire", value: "FireIcon" },
                            { label: "Sparkles", value: "SparklesIcon" },
                            { label: "Clock", value: "ClockIcon" },
                        ],
                    },
                },
            },
        ],
    };
var ll = a(408278),
    la = a(111159),
    lt = a(876798),
    ln = a(831544),
    lo = a(83107),
    li = a(123292),
    lr = a(825484),
    ls = a(171891);
function ld(e) {
    let { pressed: l, ...a } = e;
    return (0, n.jsx)(ls.S, {
        ...a,
        "data-mana-component": "toggle-button",
        role: "button",
        "aria-pressed": l,
        variant: "togglebutton",
    });
}
var lu = a(523505);
let lc = {
    title: "Buttons",
    stories: [
        {
            name: "Button",
            id: "button",
            component: p.$,
            docs: "https://design.discord.tools/components/web/buttons/button",
            controls: {
                text: { label: "Text", type: "text", defaultValue: "Click me" },
                variant: {
                    label: "Variant",
                    type: "select",
                    defaultValue: "primary",
                    options: [
                        { label: "Primary", value: "primary" },
                        { label: "Secondary", value: "secondary" },
                        { label: "Critical Primary", value: "critical-primary" },
                        { label: "Critical Secondary", value: "critical-secondary" },
                        { label: "Active", value: "active" },
                        { label: "Overlay Primary", value: "overlay-primary" },
                        { label: "Overlay Secondary", value: "overlay-secondary" },
                        { label: "Expressive", value: "expressive" },
                    ],
                },
                size: {
                    label: "Size",
                    type: "select",
                    defaultValue: "md",
                    options: [
                        { label: "Small", value: "sm" },
                        { label: "Medium", value: "md" },
                    ],
                },
                disabled: { label: "Disabled", type: "boolean", defaultValue: !1 },
                loading: { label: "Loading", type: "boolean", defaultValue: !1 },
                fullWidth: { label: "Full Width", type: "boolean", defaultValue: !1 },
                minWidth: { label: "Min width", type: "text", defaultValue: "" },
            },
        },
        {
            name: "IconButton",
            id: "icon-button",
            docs: "https://design.discord.tools/components/web/buttons/icon-button",
            component: function (e) {
                return (0, n.jsx)(ll.K, { ...e, icon: la.ClydeIcon, "aria-label": "Clyde" });
            },
            controls: {
                variant: {
                    label: "Variant",
                    type: "select",
                    defaultValue: "primary",
                    options: [
                        { label: "Primary", value: "primary" },
                        { label: "Secondary", value: "secondary" },
                        { label: "Critical Primary", value: "critical-primary" },
                        { label: "Critical Secondary", value: "critical-secondary" },
                        { label: "Active", value: "active" },
                        { label: "Overlay Primary", value: "overlay-primary" },
                        { label: "Overlay Secondary", value: "overlay-secondary" },
                        { label: "Icon Only", value: "icon-only" },
                    ],
                },
                size: {
                    label: "Size",
                    type: "select",
                    defaultValue: "md",
                    options: [
                        { label: "Small", value: "sm" },
                        { label: "Medium", value: "md" },
                    ],
                },
                disabled: { label: "Disabled", type: "boolean", defaultValue: !1 },
                loading: { label: "Loading", type: "boolean", defaultValue: !1 },
            },
        },
        {
            id: "toggle-button",
            name: "ToggleButton",
            component: function (e) {
                let { disabled: l, size: a, text: t } = e,
                    [i, r] = o.useState(!1);
                return (0, n.jsx)(ld, { text: t, size: a, disabled: l, pressed: i, onClick: () => r(!i) });
            },
            controls: {
                text: { type: "text", label: "Text", defaultValue: "Toggle me" },
                size: {
                    type: "select",
                    label: "Size",
                    defaultValue: "md",
                    options: [
                        { label: "Small", value: "sm" },
                        { label: "Medium", value: "md" },
                    ],
                },
                disabled: { type: "boolean", label: "Disabled", defaultValue: !1 },
            },
        },
        {
            name: "ToggleIconButton",
            id: "toggle-icon-button",
            component: function (e) {
                let { swapIcon: l, ...a } = e,
                    [t, i] = o.useState(!1),
                    r = (0, n.jsx)(lt.k, {
                        ...a,
                        icon: ln.MicrophoneIcon,
                        selectedIcon: l ? lo.MicrophoneSlashIcon : void 0,
                        pressed: t,
                        "aria-label": "Mute",
                        onClick: () => i((e) => !e),
                    });
                return "overlay" === a.variant
                    ? (0, n.jsx)(c.B, {
                          align: "center",
                          justify: "center",
                          padding: 32,
                          fullWidth: !1,
                          className: lu.B,
                          children: r,
                      })
                    : r;
            },
            controls: {
                variant: {
                    label: "Variant",
                    type: "select",
                    defaultValue: "default",
                    options: [
                        { label: "Default", value: "default" },
                        { label: "Critical", value: "critical" },
                        { label: "Icon Only", value: "icon-only" },
                        { label: "Overlay", value: "overlay" },
                    ],
                },
                size: {
                    label: "Size",
                    type: "select",
                    defaultValue: "md",
                    options: [
                        { label: "Small", value: "sm" },
                        { label: "Medium", value: "md" },
                    ],
                },
                swapIcon: { label: "Swap Icon When Selected", type: "boolean", defaultValue: !0 },
                disabled: { label: "Disabled", type: "boolean", defaultValue: !1 },
            },
        },
        {
            name: "TextButton",
            id: "text-button",
            docs: "https://design.discord.tools/components/web/buttons/text-button",
            component: li.Q,
            controls: {
                text: { label: "Text", type: "text", defaultValue: "Link Button" },
                variant: {
                    label: "Variant",
                    type: "select",
                    defaultValue: "primary",
                    options: [
                        { label: "Primary", value: "primary" },
                        { label: "Secondary", value: "secondary" },
                        { label: "Always White", value: "always-white" },
                        { label: "Critical", value: "critical" },
                    ],
                },
                disabled: { label: "Disabled", type: "boolean", defaultValue: !1 },
            },
        },
        {
            name: "ButtonGroup",
            id: "button-group",
            docs: "https://design.discord.tools/components/web/buttons/button-group",
            component: function (e) {
                return (0, n.jsxs)(lr.e, {
                    ...e,
                    children: [
                        (0, n.jsx)(p.$, { variant: "secondary", text: "Cancel" }),
                        (0, n.jsx)(p.$, { variant: "primary", text: "Submit" }),
                    ],
                });
            },
            controls: {
                size: {
                    label: "Size",
                    type: "select",
                    defaultValue: "md",
                    options: [
                        { label: "Small", value: "sm" },
                        { label: "Medium", value: "md" },
                    ],
                },
                direction: {
                    label: "Direction",
                    type: "select",
                    defaultValue: "horizontal",
                    options: [
                        { label: "Horizontal", value: "horizontal" },
                        { label: "Vertical", value: "vertical" },
                    ],
                },
                fullWidth: { label: "Full Width", type: "boolean", defaultValue: !1 },
            },
        },
    ],
};
var lp = a(148149),
    lb = a(771871),
    lm = a(143129);
function lh() {
    return (0, n.jsxs)(c.B, {
        gap: 16,
        padding: { top: 16 },
        children: [
            (0, n.jsx)(eX.k, { label: "Display Name", placeholder: "Jane Doe" }),
            (0, n.jsx)(eX.k, { label: "Email", type: "email", placeholder: "jane@example.com" }),
            (0, n.jsx)(c.B, {
                direction: "horizontal",
                children: (0, n.jsx)(p.$, { text: "Save Changes", variant: "secondary", size: "sm" }),
            }),
        ],
    });
}
function ly() {
    let [e, l] = o.useState("mentions");
    return (0, n.jsx)(c.B, {
        gap: 16,
        padding: { top: 16 },
        children: (0, n.jsx)(lb.z, {
            label: "Notify me about",
            value: e,
            onChange: l,
            options: [
                { value: "all", name: "All messages" },
                { value: "mentions", name: "Only @mentions" },
                { value: "none", name: "Nothing", desc: "You can still browse this server at your own pace." },
            ],
        }),
    });
}
function lf() {
    let [e, l] = o.useState(!0),
        [a, t] = o.useState(!1);
    return (0, n.jsxs)(c.B, {
        gap: 16,
        padding: { top: 16 },
        children: [
            (0, n.jsx)(lm.d, {
                label: "Allow direct messages",
                description: "Members of this server can send you direct messages.",
                checked: e,
                onChange: l,
            }),
            (0, n.jsx)(lm.d, {
                label: "Share activity status",
                description: "Show other members what you're playing.",
                checked: a,
                onChange: t,
            }),
        ],
    });
}
let lx = [
        { id: "account", label: "Account", icon: la.ClydeIcon, panel: () => (0, n.jsx)(lh, {}) },
        { id: "notifications", label: "Notifications", count: 10, panel: () => (0, n.jsx)(ly, {}) },
        { id: "privacy", label: "Privacy", panel: () => (0, n.jsx)(lf, {}) },
    ],
    lv = {
        title: "Tabs",
        stories: [
            {
                name: "Tabs",
                id: "tabs",
                component: function (e) {
                    let { variant: l, showCounts: a, disabled: t, keyboardActivation: i, panelAnimation: r } = e,
                        [s, d] = o.useState("account"),
                        u = a ? lx : lx.map((e) => ({ ...e, count: void 0 }));
                    return (0, n.jsx)(lp.t, {
                        "aria-label": "User settings",
                        items: u,
                        selectedId: s,
                        onChange: d,
                        variant: l,
                        disabled: t,
                        keyboardActivation: i,
                        panelAnimation: r,
                    });
                },
                controls: {
                    variant: {
                        label: "Variant",
                        type: "select",
                        defaultValue: "default",
                        options: [
                            { label: "Default", value: "default" },
                            { label: "Overlay", value: "overlay" },
                        ],
                    },
                    showCounts: { label: "Show Counts", type: "boolean", defaultValue: !0 },
                    disabled: { label: "Disabled", type: "boolean", defaultValue: !1 },
                    keyboardActivation: {
                        label: "Keyboard Activation",
                        type: "select",
                        defaultValue: "manual",
                        options: [
                            { label: "Manual", value: "manual" },
                            { label: "Automatic", value: "automatic" },
                        ],
                    },
                    panelAnimation: {
                        label: "Panel Animation",
                        type: "select",
                        defaultValue: "none",
                        options: [
                            { label: "None", value: "none" },
                            { label: "Fade", value: "fade" },
                        ],
                    },
                },
            },
        ],
    };
var lg = a(70254),
    lj = a(840140),
    lV = a(184705),
    lC = a(720341),
    lS = a(683071);
let lw = (0, a(400845).Ay)({
    kind: "user",
    name: "2025-10-mana-date-inputs",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
function lk(e) {
    return lw.useConfig({ location: e }).enabled;
}
let lM = {
    title: "Calendar",
    stories: [
        {
            id: "calendar",
            name: "Calendar",
            component: function (e) {
                let { disabled: l, readOnly: a, showMinMax: t } = e,
                    [i, r] = o.useState((0, lg.Ec)((0, lg.Xj)())),
                    s = o.useCallback((e) => {
                        r(e);
                    }, []),
                    u = o.useCallback(() => {
                        r(null);
                    }, []),
                    b = o.useCallback(() => {
                        r((0, lg.Ec)((0, lg.Xj)()));
                    }, []),
                    m = o.useCallback(() => {
                        r((0, lj._U)("2024-12-25"));
                    }, []);
                return lk("CalendarStory")
                    ? (0, n.jsxs)(c.B, {
                          direction: "vertical",
                          gap: "md",
                          children: [
                              (0, n.jsx)(lC.V, {
                                  value: i,
                                  onChange: s,
                                  disabled: l,
                                  readOnly: a,
                                  minValue: t ? (0, lj._U)("2024-01-01") : void 0,
                                  maxValue: t ? (0, lj._U)("2024-12-31") : void 0,
                                  "aria-label": "Select a date",
                              }),
                              (0, n.jsxs)(d.E, {
                                  variant: "body-sm/normal",
                                  children: [
                                      "Selected date: ",
                                      null != i ? (0, lV.default)(i.toDate((0, lg.Xj)()), "MMMM d, yyyy") : "None",
                                  ],
                              }),
                              (0, n.jsxs)(c.B, {
                                  direction: "horizontal",
                                  gap: "sm",
                                  children: [
                                      (0, n.jsx)(p.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: "Clear",
                                          onClick: u,
                                          disabled: l || a,
                                      }),
                                      (0, n.jsx)(p.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: "Set Today",
                                          onClick: b,
                                          disabled: l || a,
                                      }),
                                      (0, n.jsx)(p.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: "Set Dec 25",
                                          onClick: m,
                                          disabled: l || a,
                                      }),
                                  ],
                              }),
                          ],
                      })
                    : (0, n.jsx)(lS.w, {
                          type: "critical",
                          message:
                              "This component is experimental and only available behind the 2025-10-mana-date-inputs experiment. Do not use this in production yet.",
                          role: "none",
                      });
            },
            controls: {
                disabled: { type: "boolean", label: "Disabled", defaultValue: !1 },
                readOnly: { type: "boolean", label: "Read Only", defaultValue: !1 },
                showMinMax: { type: "boolean", label: "Show Min/Max (2024)", defaultValue: !1 },
            },
        },
    ],
};
var lI = a(885574),
    lE = a(150934);
let lT = {
    title: "Checkbox",
    stories: [
        {
            id: "checkbox",
            name: "Checkbox",
            component: function (e) {
                let { label: l, description: a, disabled: t, labelType: i, showIcons: r } = e,
                    [s, u] = o.useState(!1),
                    b = o.useCallback(() => {
                        u(!0);
                    }, []),
                    m = o.useCallback(() => {
                        u(!1);
                    }, []),
                    h = o.useCallback(() => {
                        u((e) => !e);
                    }, []);
                return (0, n.jsxs)(c.B, {
                    direction: "vertical",
                    gap: "md",
                    children: [
                        (0, n.jsx)(lE.S, {
                            checked: s,
                            onChange: (e) => u(e),
                            disabled: t,
                            label: l,
                            description: null != a || "" === a ? a : void 0,
                            value: "checkbox-value",
                            labelType: i,
                            leadingIcon: r ? lI.CircleInformationIcon : void 0,
                        }),
                        (0, n.jsxs)(d.E, {
                            variant: "body-sm/normal",
                            children: ["Current state: ", s ? "Checked" : "Unchecked"],
                        }),
                        (0, n.jsxs)(c.B, {
                            direction: "horizontal",
                            gap: "sm",
                            children: [
                                (0, n.jsx)(p.$, {
                                    variant: "secondary",
                                    size: "sm",
                                    text: "Check",
                                    onClick: b,
                                    disabled: t,
                                }),
                                (0, n.jsx)(p.$, {
                                    variant: "secondary",
                                    size: "sm",
                                    text: "Uncheck",
                                    onClick: m,
                                    disabled: t,
                                }),
                                (0, n.jsx)(p.$, {
                                    variant: "primary",
                                    size: "sm",
                                    text: "Toggle",
                                    onClick: h,
                                    disabled: t,
                                }),
                            ],
                        }),
                    ],
                });
            },
            controls: {
                label: { type: "text", label: "Label", defaultValue: "Accept terms and conditions" },
                disabled: { type: "boolean", label: "Disabled", defaultValue: !1 },
                labelType: {
                    type: "select",
                    label: "Label Type",
                    options: [
                        { label: "Primary", value: "primary" },
                        { label: "Secondary", value: "secondary" },
                    ],
                    defaultValue: "primary",
                },
                description: { type: "text", label: "Description", defaultValue: "" },
                showIcons: { type: "boolean", label: "Show Icons", defaultValue: !1 },
            },
        },
    ],
};
var lA = a(167417);
let lD = {
    title: "CheckboxGroup",
    stories: [
        {
            id: "checkboxgroup",
            name: "CheckboxGroup",
            component: function (e) {
                let {
                        disabled: l,
                        optionCount: a,
                        label: t,
                        optionLabel: i,
                        description: r,
                        showIcons: s,
                        withMixedDisabledOptions: u,
                    } = e,
                    [b, m] = o.useState(["option1"]),
                    h = o.useMemo(
                        () =>
                            [
                                {
                                    label: null != i ? `${i} 1` : "Option 1",
                                    value: "option1",
                                    description: null == r || "" === r ? void 0 : r,
                                    leadingIcon: s ? lI.CircleInformationIcon : void 0,
                                    disabled: !u && void 0,
                                },
                                {
                                    label: null != i ? `${i} 2` : "Option 2",
                                    value: "option2",
                                    description: null == r || "" === r ? void 0 : r,
                                    leadingIcon: s ? lI.CircleInformationIcon : void 0,
                                    disabled: !!u || void 0,
                                },
                                {
                                    label: null != i ? `${i} 3` : "Option 3",
                                    value: "option3",
                                    description: null == r || "" === r ? void 0 : r,
                                    leadingIcon: s ? lI.CircleInformationIcon : void 0,
                                    disabled: !u && void 0,
                                },
                                {
                                    label: null != i ? `${i} 4` : "Option 4",
                                    value: "option4",
                                    description: null == r || "" === r ? void 0 : r,
                                    leadingIcon: s ? lI.CircleInformationIcon : void 0,
                                    disabled: !!u || void 0,
                                },
                                {
                                    label: null != i ? `${i} 5` : "Option 5",
                                    value: "option5",
                                    description: null == r || "" === r ? void 0 : r,
                                    leadingIcon: s ? lI.CircleInformationIcon : void 0,
                                    disabled: !u && void 0,
                                },
                            ].slice(0, Math.max(1, Math.min(5, a))),
                        [a, i, r, s, u],
                    ),
                    y = o.useCallback((e) => {
                        m(e);
                    }, []),
                    f = o.useCallback(() => {
                        m(h.map((e) => e.value));
                    }, [h]),
                    x = o.useCallback(() => {
                        m([]);
                    }, []),
                    v = o.useCallback(() => {
                        h.length > 0 && m([h[0].value]);
                    }, [h]);
                return (0, n.jsxs)(c.B, {
                    direction: "vertical",
                    gap: "md",
                    children: [
                        (0, n.jsx)(lA.$, { selectedValues: b, label: t, onChange: y, options: h, disabled: l }),
                        (0, n.jsxs)(d.E, {
                            variant: "body-sm/normal",
                            children: ["Current selection: ", b.length > 0 ? b.join(", ") : "None"],
                        }),
                        (0, n.jsxs)(c.B, {
                            direction: "horizontal",
                            gap: "sm",
                            children: [
                                (0, n.jsx)(p.$, {
                                    variant: "secondary",
                                    size: "sm",
                                    text: "Select All",
                                    onClick: f,
                                    disabled: l || 0 === h.length,
                                }),
                                (0, n.jsx)(p.$, {
                                    variant: "secondary",
                                    size: "sm",
                                    text: "Select First",
                                    onClick: v,
                                    disabled: l || 0 === h.length,
                                }),
                                (0, n.jsx)(p.$, {
                                    variant: "primary",
                                    size: "sm",
                                    text: "Clear All",
                                    onClick: x,
                                    disabled: l,
                                }),
                            ],
                        }),
                    ],
                });
            },
            controls: {
                label: { type: "text", label: "Label", defaultValue: "Mana Checkbox Group" },
                disabled: { type: "boolean", label: "Disabled", defaultValue: !1 },
                optionCount: {
                    type: "select",
                    label: "Number of Options",
                    options: [
                        { label: "1", value: 1 },
                        { label: "2", value: 2 },
                        { label: "3", value: 3 },
                        { label: "4", value: 4 },
                        { label: "5", value: 5 },
                    ],
                    defaultValue: 3,
                },
                optionLabel: { type: "text", label: "Option Label", defaultValue: "Option" },
                description: { type: "text", label: "Description", defaultValue: "" },
                showIcons: { type: "boolean", label: "Show Icons", defaultValue: !1 },
                withMixedDisabledOptions: { type: "boolean", label: "Mixed Disabled Options", defaultValue: !1 },
            },
        },
    ],
};
var lN = a(311409),
    lL = a(349494),
    lR = a(6781);
let lB = [
        { label: "3 days", value: "3-days", ms: 2592e5 },
        { label: "1 day", value: "1-day", ms: 864e5 },
        { label: "5 hours", value: "5-hours", ms: 18e6 },
        { label: "10 minutes", value: "10-minutes", ms: 6e5 },
        { label: "10 seconds, to see onEnd", value: "10-seconds", ms: 1e4 },
    ],
    lP = [
        { label: "Timer", value: "timer" },
        { label: "Days left", value: "days-left" },
    ],
    lz = [
        { label: "md (large promotions)", value: "md" },
        { label: "sm (badge size)", value: "sm" },
    ],
    lO = [
        { label: "Overlay secondary", value: "overlay-secondary" },
        { label: "Overlay primary", value: "overlay-primary" },
    ];
function l$(e) {
    let {
        endsAt: l,
        appearance: a,
        size: t,
        variant: o,
        showDays: i = !1,
        showSeconds: r = !1,
        showIcon: s = !0,
        onEnd: d,
    } = e;
    return "days-left" === a
        ? (0, n.jsx)(lN.G, { endsAt: l, appearance: "days-left", size: t, variant: o, showIcon: s, onEnd: d })
        : (0, n.jsx)(lN.G, {
              endsAt: l,
              appearance: "timer",
              size: t,
              variant: o,
              showDays: i,
              showSeconds: r,
              showIcon: s,
              onEnd: d,
          });
}
function lG(e) {
    let { endTime: l, ...a } = e,
        t = (0, lL.A8)(
            lB.find((e) => {
                let { value: a } = e;
                return a === l;
            })?.ms ?? 864e5,
        ),
        [i, r] = o.useState([]);
    return (0, n.jsxs)(c.B, {
        gap: 8,
        children: [
            (0, n.jsx)(c.B, {
                direction: "horizontal",
                align: "center",
                children: (0, n.jsx)(l$, {
                    endsAt: t,
                    onEnd: function () {
                        r((e) => [...e, new Date().toLocaleTimeString()]);
                    },
                    ...a,
                }),
            }),
            (0, n.jsx)(d.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                children: 0 === i.length ? "onEnd: not called yet" : `onEnd called at ${i.join(", ")}`,
            }),
        ],
    });
}
function lF(e) {
    let { children: l, onBackdrop: a = !1 } = e;
    return (0, n.jsx)(d.E, {
        variant: "body-xs/normal",
        color: a ? "none" : "text-muted",
        className: a ? lR.P : void 0,
        children: l,
    });
}
let lq = {
    appearance: { label: "Appearance", type: "select", defaultValue: "timer", options: lP },
    size: { label: "Size", type: "select", defaultValue: "md", options: lz },
    variant: { label: "Color", type: "select", defaultValue: "overlay-secondary", options: lO },
    showDays: {
        label: "Show days",
        hint: "Splits days out of the hours, for offers longer than a day.",
        type: "boolean",
        defaultValue: !1,
        isVisible: (e) => "timer" === e.appearance,
    },
    showSeconds: {
        label: "Show seconds",
        type: "boolean",
        defaultValue: !1,
        isVisible: (e) => "timer" === e.appearance,
    },
    showIcon: {
        label: "Show icon",
        hint: "Hide it when a clock or timer icon is already beside it.",
        type: "boolean",
        defaultValue: !0,
    },
    endTime: {
        label: "Ends in",
        type: "select",
        defaultValue: "3-days",
        options: lB.map((e) => {
            let { label: l, value: a } = e;
            return { label: l, value: a };
        }),
    },
};
var lH = a(441349);
let l_ = {
    title: "DatePicker",
    stories: [
        {
            id: "date-picker",
            name: "DatePicker",
            component: function (e) {
                let { label: l, description: a, errorMessage: t, disabled: i, required: r, showMinMax: s } = e,
                    [d, u] = o.useState((0, lg.Ec)((0, lg.Xj)())),
                    b = o.useCallback((e) => {
                        u(e);
                    }, []),
                    m = o.useCallback(() => {
                        u(null);
                    }, []),
                    h = o.useCallback(() => {
                        u((0, lg.Ec)((0, lg.Xj)()));
                    }, []),
                    y = o.useCallback(() => {
                        u((0, lj._U)("2024-12-25"));
                    }, []);
                return lk("CalendarStory")
                    ? (0, n.jsxs)(c.B, {
                          direction: "vertical",
                          gap: "md",
                          children: [
                              (0, n.jsx)(lH.l, {
                                  label: l,
                                  description: "" !== a ? a : void 0,
                                  value: d,
                                  onChange: b,
                                  disabled: i,
                                  required: r,
                                  minValue: s ? (0, lj._U)("2024-01-01") : void 0,
                                  maxValue: s ? (0, lj._U)("2024-12-31") : void 0,
                                  errorMessage: "" !== t ? t : void 0,
                                  helperText: null != d ? (0, lV.default)(d.toDate((0, lg.Xj)()), "MMMM d, yyyy") : "",
                              }),
                              (0, n.jsxs)(c.B, {
                                  direction: "horizontal",
                                  gap: "sm",
                                  children: [
                                      (0, n.jsx)(p.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: "Clear",
                                          onClick: m,
                                          disabled: i,
                                      }),
                                      (0, n.jsx)(p.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: "Set Today",
                                          onClick: h,
                                          disabled: i,
                                      }),
                                      (0, n.jsx)(p.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: "Set Dec 25",
                                          onClick: y,
                                          disabled: i,
                                      }),
                                  ],
                              }),
                          ],
                      })
                    : (0, n.jsx)(lS.w, {
                          type: "critical",
                          message:
                              "This component is experimental and only available behind the 2025-10-mana-date-inputs experiment. Do not use this in production yet.",
                          role: "none",
                      });
            },
            controls: {
                label: { type: "text", label: "Label", defaultValue: "Select a date" },
                description: { type: "text", label: "Description", defaultValue: "Choose your preferred date" },
                errorMessage: { type: "text", label: "Error Message", defaultValue: "" },
                disabled: { type: "boolean", label: "Disabled", defaultValue: !1 },
                required: { type: "boolean", label: "Required", defaultValue: !1 },
                showMinMax: { type: "boolean", label: "Show Min/Max (2024)", defaultValue: !1 },
            },
        },
    ],
};
var lU = a(912295),
    lW = a(393570),
    lX = a(755357),
    lZ = a(10083),
    lY = a(51340),
    lK = a(372177),
    lQ = a(561392),
    lJ = a(286615),
    l0 = a(452027),
    l1 = a(81466),
    l2 = a(862301),
    l4 = a(116711),
    l3 = a(221174),
    l5 = a(376887),
    l8 = a(668953),
    l6 = a(881636),
    l7 = a(859962);
function l9(e) {
    let {
            value: l,
            onChange: a,
            minValue: t,
            maxValue: i,
            isDisabled: s = !1,
            isReadOnly: u = !1,
            visibleMonths: c = 1,
            className: p,
            "aria-label": b,
        } = e,
        { i18n: m, locale: h } = (0, l4.G9)(),
        y = l?.start ?? null,
        [f, x] = o.useState(y);
    return (
        o.useEffect(() => {
            x(y);
        }, [y]),
        (0, n.jsx)(l3._e, {
            value: l,
            focusedValue: f,
            onFocusChange: x,
            onChange: a,
            minValue: t,
            maxValue: i,
            isDisabled: s,
            isReadOnly: u,
            visibleDuration: { months: c },
            "aria-label": b,
            "data-mana-component": "range-calendar",
            className: r()(l7.BJ, c > 1 && l7.Q7, p),
            children: (e) =>
                (0, n.jsxs)(n.Fragment, {
                    children: [
                        (0, n.jsxs)("header", {
                            className: l7.I4,
                            children: [
                                (0, n.jsx)(ll.K, {
                                    variant: "icon-only",
                                    size: "sm",
                                    icon: l8.ChevronLargeLeftIcon,
                                    "aria-label": m.CALENDAR_PREVIOUS_MONTH_LABEL,
                                    onClick: () => e.state.focusPreviousPage(),
                                    slot: "previous",
                                }),
                                (0, n.jsx)("div", {
                                    className: l7.Wb,
                                    "aria-live": "polite",
                                    children: Array.from({ length: c }, (l, a) => {
                                        let t = e.state.visibleRange.start
                                            .add({ months: a })
                                            .toDate(e.state.timeZone)
                                            .toLocaleDateString(h, {
                                                month: "long",
                                                year: "numeric",
                                                timeZone: e.state.timeZone,
                                            });
                                        return (0, n.jsx)(
                                            d.E,
                                            { variant: "body-md/medium", color: "text-strong", children: t },
                                            a,
                                        );
                                    }),
                                }),
                                (0, n.jsx)(ll.K, {
                                    variant: "icon-only",
                                    size: "sm",
                                    icon: l6.ChevronLargeRightIcon,
                                    onClick: () => e.state.focusNextPage(),
                                    "aria-label": m.CALENDAR_NEXT_MONTH_LABEL,
                                    slot: "next",
                                }),
                            ],
                        }),
                        (0, n.jsx)("div", {
                            className: l7.US,
                            children: Array.from({ length: c }, (e, l) =>
                                (0, n.jsx)(l5.N, { offset: { months: l }, isRangeSelection: !0 }, l),
                            ),
                        }),
                    ],
                }),
        })
    );
}
var ae = a(341450);
function al(e) {
    let {
            value: l,
            onChange: a,
            minValue: t,
            maxValue: o,
            placeholderValue: i,
            startName: s,
            endName: d,
            fullWidth: u = !1,
            granularity: c = "day",
            ...p
        } = e,
        { i18n: b } = (0, l4.G9)(),
        { fieldProps: m } = (0, l0.n)(p),
        { disabled: h, errorMessage: y, required: f = !1 } = m,
        x = { hasError: null != y && "" !== y },
        {
            refs: v,
            floatingStyles: g,
            isOpen: j,
            setIsOpen: V,
            context: C,
            getFloatingProps: S,
            getReferenceProps: w,
        } = (0, lQ.u)({ matchReferenceWidth: !1, placement: "bottom-start" }),
        { isMounted: k, styles: M } = (0, lJ.DL)(C, {
            common: (e) => {
                let { side: l } = e;
                return { transformOrigin: `${"top" === l ? "bottom" : "top"} center` };
            },
            initial: { opacity: 0.5, transform: "scaleY(0.96)" },
            duration: 100,
        }),
        I = (e) => {
            (a(e), e?.start != null && e?.end != null && V(!1));
        };
    return (0, n.jsx)(l0.D, {
        ...m,
        children: (e) =>
            (0, n.jsx)(l2.F, {
                className: u ? ae.e2 : "minute" === c ? ae.oU : ae.qX,
                validation: x,
                ref: v.setReference,
                ...w(),
                children: (0, n.jsxs)(lW.Ur, {
                    id: e.controlId,
                    "aria-labelledby": e.labelId,
                    "aria-describedby": e.describedById,
                    "aria-invalid": null != e.errorMessageId,
                    "aria-errormessage": e.errorMessageId,
                    value: l,
                    onChange: I,
                    isDisabled: h,
                    isRequired: f,
                    minValue: t,
                    maxValue: o,
                    placeholderValue: i,
                    granularity: c,
                    startName: s,
                    endName: d,
                    "data-mana-component": "date-range-picker",
                    className: ae.Nz,
                    children: [
                        (0, n.jsxs)(lX.Y, {
                            className: ae.wO,
                            children: [
                                (0, n.jsx)(lZ.J3, {
                                    slot: "start",
                                    children: (e) =>
                                        (0, n.jsx)(lZ.Eu, {
                                            segment: e,
                                            className: r()(ae.mX, e.isPlaceholder && ae.qf),
                                        }),
                                }),
                                (0, n.jsx)("span", { className: ae.me, "aria-hidden": "true", children: "\u2192" }),
                                (0, n.jsx)(lZ.J3, {
                                    slot: "end",
                                    children: (e) =>
                                        (0, n.jsx)(lZ.Eu, {
                                            segment: e,
                                            className: r()(ae.mX, e.isPlaceholder && ae.qf),
                                        }),
                                }),
                                (0, n.jsx)(lY.$, {
                                    className: ae.B7,
                                    onClick: () => V(!j),
                                    "aria-label": b.DATE_INPUT_OPEN_CALENDAR_LABEL,
                                    children: (0, n.jsx)(l1.CalendarIcon, { size: "sm", color: "currentColor" }),
                                }),
                            ],
                        }),
                        j &&
                            k &&
                            (0, n.jsx)("div", {
                                ...S(),
                                ref: v.setFloating,
                                style: g,
                                className: ae.oO,
                                children: (0, n.jsx)(lU.n1, {
                                    contain: !0,
                                    restoreFocus: !0,
                                    children: (0, n.jsx)(lK.lG, {
                                        "aria-label": b.DATE_INPUT_OPEN_CALENDAR_LABEL,
                                        style: M,
                                        className: ae.r3,
                                        children: (0, n.jsx)(l9, {
                                            value: l,
                                            onChange: I,
                                            minValue: t,
                                            maxValue: o,
                                            isDisabled: h,
                                            visibleMonths: 2,
                                        }),
                                    }),
                                }),
                            }),
                    ],
                }),
            }),
    });
}
let aa = {
    title: "DateRangePicker",
    stories: [
        {
            id: "date-range-picker",
            name: "DateRangePicker",
            component: function (e) {
                let { label: l, errorMessage: a, description: t, disabled: i, required: r, showMinMax: s } = e,
                    [d, u] = o.useState({
                        start: (0, lg.Ec)((0, lg.Xj)()),
                        end: (0, lg.Ec)((0, lg.Xj)()).add({ days: 7 }),
                    }),
                    b = o.useCallback((e) => {
                        u(e);
                    }, []),
                    m = o.useCallback(() => {
                        u(null);
                    }, []),
                    h = o.useCallback(() => {
                        let e = (0, lg.Ec)((0, lg.Xj)());
                        u({ start: e, end: e.add({ days: 7 }) });
                    }, []),
                    y = (0, lg.Ec)((0, lg.Xj)()),
                    f = s ? y.subtract({ weeks: 1 }) : void 0,
                    x = s ? y.add({ weeks: 2 }) : void 0;
                return lk("DateRangePickerStory")
                    ? (0, n.jsxs)(c.B, {
                          direction: "vertical",
                          gap: "md",
                          children: [
                              (0, n.jsx)(al, {
                                  label: l,
                                  description: "" !== t ? t : void 0,
                                  value: d,
                                  onChange: b,
                                  disabled: i,
                                  required: r,
                                  errorMessage: "" !== a ? a : void 0,
                                  minValue: f,
                                  maxValue: x,
                                  helperText: (function () {
                                      if (null == d) return "";
                                      let e = (0, lV.default)(d.start.toDate((0, lg.Xj)()), "MMMM d, yyyy"),
                                          l = (0, lV.default)(d.end.toDate((0, lg.Xj)()), "MMMM d, yyyy");
                                      return `${e} \u{2013} ${l}`;
                                  })(),
                              }),
                              (0, n.jsxs)(c.B, {
                                  direction: "horizontal",
                                  gap: "sm",
                                  children: [
                                      (0, n.jsx)(p.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: "Clear",
                                          onClick: m,
                                          disabled: i,
                                      }),
                                      (0, n.jsx)(p.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: "This Week",
                                          onClick: h,
                                          disabled: i,
                                      }),
                                  ],
                              }),
                          ],
                      })
                    : (0, n.jsx)(lS.w, {
                          type: "critical",
                          message:
                              "This component is experimental and only available behind the 2025-10-mana-date-inputs experiment. Do not use this in production yet.",
                          role: "none",
                      });
            },
            controls: {
                label: { type: "text", label: "Label", defaultValue: "Select a date range" },
                description: { type: "text", label: "Description", defaultValue: "Choose your preferred date range" },
                errorMessage: { type: "text", label: "Error Message", defaultValue: "" },
                disabled: { type: "boolean", label: "Disabled", defaultValue: !1 },
                required: { type: "boolean", label: "Required", defaultValue: !1 },
                showMinMax: { type: "boolean", label: "Show Min/Max (\xb11 week)", defaultValue: !1 },
            },
        },
    ],
};
var at = a(270003),
    an = a(691885),
    ao = a(79800),
    ai = a(109802),
    ar = a(885105);
let as = [
        { label: "Aardvark", value: "aardvark", id: "aardvark" },
        { label: "Cat", value: "cat", id: "cat" },
        { label: "Dog", value: "dog", id: "dog" },
    ],
    ad = [1752220, 3066993, 3447003, 0x9b59b6, 0xe91e63, 0xf1c40f, 0xe67e22, 0xe74c3c];
function au(e) {
    let { title: l, children: a, auxiliaryContentPosition: t } = e;
    return (0, n.jsx)(l0.D, {
        disabled: !0,
        label: l,
        description: "This row is disabled at the Field level and at the control level.",
        helperText:
            "Every leaf (label, description, helper text, control) should render at a single 0.5 opacity layer.",
        auxiliaryContentPosition: t,
        children: a,
    });
}
function ac(e) {
    let { auxiliaryContentPosition: l } = e;
    return (0, n.jsxs)(c.B, {
        direction: "vertical",
        gap: 24,
        children: [
            (0, n.jsx)(au, {
                title: "Button",
                auxiliaryContentPosition: l,
                children: (0, n.jsx)("div", {
                    children: (0, n.jsx)(p.$, { text: "Remove", variant: "critical-primary", disabled: !0 }),
                }),
            }),
            (0, n.jsx)(au, {
                title: "TextButton",
                auxiliaryContentPosition: l,
                children: (0, n.jsx)("div", {
                    children: (0, n.jsx)(li.Q, { text: "View details", variant: "primary", disabled: !0 }),
                }),
            }),
            (0, n.jsx)(au, {
                title: "Switch",
                auxiliaryContentPosition: l,
                children: (0, n.jsx)(lm.d, {
                    label: "Allow direct messages",
                    disabled: !0,
                    checked: !1,
                    onChange: () => {},
                }),
            }),
            (0, n.jsx)(au, {
                title: "Checkbox",
                auxiliaryContentPosition: l,
                children: (0, n.jsx)(lE.S, {
                    label: "Accept terms",
                    disabled: !0,
                    checked: !1,
                    onChange: () => {},
                    value: "accept-terms",
                }),
            }),
            (0, n.jsx)(au, {
                title: "InputField",
                auxiliaryContentPosition: l,
                children: (0, n.jsx)(l2.F, {
                    disabled: !0,
                    children: (0, n.jsx)(d.E, {
                        variant: "body-md/normal",
                        color: "text-subtle",
                        children: "Inner InputField content",
                    }),
                }),
            }),
            (0, n.jsx)(au, {
                title: "Select",
                auxiliaryContentPosition: l,
                children: (0, n.jsx)(an.l, {
                    label: "Animal",
                    hideLabel: !0,
                    options: as,
                    selectionMode: "single",
                    onSelectionChange: () => {},
                    disabled: !0,
                }),
            }),
            (0, n.jsx)(au, {
                title: "CopyInput",
                auxiliaryContentPosition: l,
                children: (0, n.jsx)(ai.e, {
                    value: "https://discord.gg/disabled-example",
                    supportsCopy: !0,
                    onCopy: () => {},
                    disabled: !0,
                }),
            }),
            (0, n.jsx)(au, {
                title: "ColorPicker",
                auxiliaryContentPosition: l,
                children: (0, n.jsx)(ao._S, {
                    defaultColor: ad[0],
                    customColor: null,
                    colors: ad,
                    value: ad[0],
                    disabled: !0,
                    onChange: () => {},
                    renderDefaultButton: (e) => (0, n.jsx)(ao.Jg, { ...e }),
                    renderCustomButton: (e) => (0, n.jsx)(ao.N5, { ...e }),
                }),
            }),
            (0, n.jsx)(au, {
                title: "TextInput",
                auxiliaryContentPosition: l,
                children: (0, n.jsx)(eX.k, {
                    label: "Username",
                    hideLabel: !0,
                    value: "disabled-user",
                    onChange: () => {},
                    disabled: !0,
                }),
            }),
        ],
    });
}
let ap = {
    title: "Forms",
    stories: [
        {
            name: "FieldSet",
            id: "fieldset",
            component: function (e) {
                let { label: l } = e;
                return (0, n.jsx)("div", {
                    children: (0, n.jsxs)(at.n, {
                        label: "" === l ? void 0 : l,
                        children: [
                            (0, n.jsx)(eX.k, { label: "First Name" }),
                            (0, n.jsx)(eX.k, { label: "Last Name" }),
                            (0, n.jsx)(eX.k, { label: "Address" }),
                        ],
                    }),
                });
            },
            controls: { label: { type: "text", label: "Label", defaultValue: "Billing Address" } },
        },
        {
            name: "Field",
            id: "formcontrol",
            component: function (e) {
                let { description: l, ...a } = e;
                return (0, n.jsx)("div", {
                    children: (0, n.jsx)(l0.D, {
                        ...a,
                        description: "" === l ? void 0 : l,
                        icon: a.showIcon ? X.LockIcon : void 0,
                        children: (0, n.jsx)("div", {
                            className: ar.q,
                            children: (0, n.jsx)(d.E, {
                                color: "text-subtle",
                                variant: "body-md/medium",
                                children: "Field",
                            }),
                        }),
                    }),
                });
            },
            controls: {
                label: { type: "text", label: "Label", defaultValue: "First Name" },
                description: { type: "text", label: "Description", defaultValue: "This is the first name of the user" },
                helperText: {
                    type: "text",
                    label: "Helper Text",
                    defaultValue: "This is the helper text for the form control",
                },
                required: { type: "boolean", label: "Required", defaultValue: !1 },
                errorMessage: { type: "text", label: "Error Message", defaultValue: "" },
                layout: {
                    type: "select",
                    label: "Layout",
                    defaultValue: "vertical",
                    options: [
                        { label: "Vertical", value: "vertical" },
                        { label: "Horizontal", value: "horizontal" },
                        { label: "Horizontal (Responsive)", value: "horizontal-responsive" },
                    ],
                },
                badge: {
                    type: "select",
                    label: "Badge",
                    defaultValue: void 0,
                    options: [
                        { label: "None", value: void 0 },
                        { label: "New", value: "new" },
                        { label: "Beta", value: "beta" },
                        { label: "Early Access", value: "early_access" },
                        { label: "Free Trial", value: "free_trial" },
                    ],
                },
                showIcon: { type: "boolean", label: "Show Icon", defaultValue: !1 },
            },
        },
        {
            name: "Field (Disabled, under-control)",
            id: "field-disabled-under-control",
            component: ac,
            controls: {
                auxiliaryContentPosition: {
                    type: "select",
                    label: "Auxiliary Content Position",
                    defaultValue: "under-control",
                    options: [
                        { label: "Under Control (default)", value: "under-control" },
                        { label: "Under Label", value: "under-label" },
                    ],
                },
            },
        },
        {
            name: "Field (Disabled, under-label)",
            id: "field-disabled-under-label",
            component: function () {
                return (0, n.jsx)(ac, { auxiliaryContentPosition: "under-label" });
            },
        },
    ],
};
var ab = a(520923),
    am = a(318254),
    ah = a(780338),
    ay = a(340975);
function af(e) {
    return "status" === e.variant;
}
function ax(e) {
    return "promotion" === e.variant;
}
function av(e) {
    return af(e) && "connected" === e.type;
}
function ag(e) {
    return "" !== e.primaryAction;
}
function aj(e) {
    return ax(e) && !0 === e.countdown;
}
function aV(e) {
    return aj(e) && "timer" === e.countdownAppearance;
}
function aC(e) {
    let { config: l } = e,
        a = null != (0, ay.XP)(),
        t = (0, ay.dR)();
    return (0, n.jsxs)(c.B, {
        gap: 4,
        children: [
            (0, n.jsxs)(c.B, {
                direction: "horizontal",
                gap: 8,
                align: "center",
                children: [
                    (0, n.jsx)(d.E, {
                        variant: "body-sm/semibold",
                        color: "text-subtle",
                        children: a
                            ? "Design preview: showing in the app"
                            : "Design preview: show this banner across the app",
                    }),
                    (0, n.jsx)(p.$, {
                        text: a ? "Update in app" : "Enable in app",
                        variant: "primary",
                        size: "sm",
                        onClick: () => (0, ay.nh)(l),
                    }),
                    a ? (0, n.jsx)(p.$, { text: "Disable", variant: "secondary", size: "sm", onClick: ay.aL }) : null,
                ],
            }),
            (0, n.jsxs)(c.B, {
                direction: "horizontal",
                gap: 8,
                align: "center",
                children: [
                    (0, n.jsx)(d.E, {
                        variant: "body-sm/semibold",
                        color: "text-subtle",
                        children: "Closes the playground, then plays in the app:",
                    }),
                    (0, n.jsx)(p.$, {
                        text: "Replay in app",
                        variant: "secondary",
                        size: "sm",
                        disabled: t,
                        onClick: () => (0, ay.nb)(l),
                    }),
                    a
                        ? (0, n.jsx)(p.$, {
                              text: "Hide in app",
                              variant: "secondary",
                              size: "sm",
                              disabled: t,
                              onClick: ay.MF,
                          })
                        : null,
                ],
            }),
            a && t
                ? (0, n.jsx)(d.E, {
                      variant: "body-xs/normal",
                      color: "text-muted",
                      children: "Hidden in the app while a more important notice is showing.",
                  })
                : null,
        ],
    });
}
function aS(e) {
    let { children: l } = e;
    return (0, n.jsx)(d.E, { variant: "body-sm/semibold", color: "text-subtle", children: l });
}
let aw = {
        title: "Spend your Orbs for less in the Shop",
        message: "until the sale ends, with 30% off avatar decorations and profile effects.",
        primaryAction: { text: "Visit the Shop", onClick: () => {} },
        onDismiss: () => {},
    },
    ak = {
        title: "Get a year of Nitro for 30% off",
        message: "until the Black Friday sale ends, with HD streaming and custom profiles included.",
        primaryAction: { text: "Get Nitro", onClick: () => {} },
        onDismiss: () => {},
    },
    aM = [
        { label: "Timer with hours and minutes", render: (e) => ({ endsAt: e, appearance: "timer" }) },
        {
            label: "Timer with days and seconds",
            render: (e) => ({ endsAt: e, appearance: "timer", showDays: !0, showSeconds: !0 }),
        },
        { label: "Days left", render: (e) => ({ endsAt: e, appearance: "days-left" }) },
        {
            label: "Days left without the icon, since a clock is already beside it",
            render: (e) => ({ endsAt: e, appearance: "days-left", showIcon: !1 }),
            leadingAccessory: (0, n.jsx)(e1.ClockIcon, { size: "sm", color: "currentColor" }),
        },
    ];
function aI() {
    let e = (0, lL.A8)(),
        l = (0, lL.A8)(lL.s8);
    return (0, n.jsxs)(c.B, {
        gap: 12,
        children: [
            (0, n.jsx)(aS, { children: "Countdowns on time-limited promotions" }),
            aM.map((l) => {
                let { label: a, render: t, leadingAccessory: o } = l;
                return (0, n.jsxs)(
                    c.B,
                    {
                        gap: 8,
                        children: [
                            (0, n.jsx)(d.E, { variant: "body-xs/normal", color: "text-muted", children: a }),
                            (0, n.jsx)(ab.q, {
                                variant: "promotion",
                                type: "expressive",
                                leadingAccessory: o ?? (0, n.jsx)(am.OrbsIcon, { size: "sm", color: "currentColor" }),
                                countdown: t(e),
                                ...aw,
                            }),
                            (0, n.jsx)(ab.q, {
                                variant: "promotion",
                                type: "nitro",
                                leadingAccessory:
                                    o ?? (0, n.jsx)(Z.NitroWheelIcon, { size: "refresh_sm", color: "currentColor" }),
                                countdown: t(e),
                                ...ak,
                            }),
                        ],
                    },
                    a,
                );
            }),
            (0, n.jsxs)(c.B, {
                gap: 8,
                children: [
                    (0, n.jsx)(d.E, {
                        variant: "body-xs/normal",
                        color: "text-muted",
                        children: "Timer and days left on the last day",
                    }),
                    [aM[0], aM[2]].map((e) => {
                        let { label: a, render: t } = e;
                        return (0, n.jsx)(
                            ab.q,
                            {
                                variant: "promotion",
                                type: "expressive",
                                leadingAccessory: (0, n.jsx)(am.OrbsIcon, { size: "sm", color: "currentColor" }),
                                countdown: t(l),
                                ...aw,
                            },
                            a,
                        );
                    }),
                ],
            }),
        ],
    });
}
let aE = [
        { label: "Critical", value: "critical" },
        { label: "Warning", value: "warning" },
        { label: "Info", value: "info" },
        { label: "Connected", value: "connected" },
    ],
    aT = [
        { label: "Expressive", value: "expressive" },
        { label: "Nitro", value: "nitro" },
    ],
    aA = [
        { label: "None", value: "none" },
        { label: "Icon", value: "icon" },
        { label: "Image (16:9)", value: "image" },
        { label: "Wide image", value: "wide-image" },
    ],
    aD = [
        { label: "Voice", value: "voice" },
        { label: "Video", value: "video" },
        { label: "Stage", value: "stage" },
    ],
    aN = {
        variant: {
            label: "Variant",
            type: "select",
            defaultValue: "status",
            options: [
                { label: "Status", value: "status" },
                { label: "Promotion", value: "promotion" },
            ],
        },
        type: {
            label: "Type",
            type: "select",
            defaultValue: "warning",
            options: [...aE, ...aT],
            getOptions: (e) => (ax(e) ? aT : aE),
        },
        title: { label: "Title", hint: "Optional bold lead-in.", type: "text", defaultValue: "" },
        message: {
            label: "Message",
            type: "text",
            defaultValue:
                "Discord will be down for maintenance tonight from 10pm to 11pm, so voice calls and messages might not work.",
        },
        link: {
            label: "Link",
            hint: "The `link` prop: a link after the message, to Discord Status. Leave empty for no link.",
            type: "text",
            defaultValue: "",
        },
        leadingAccessory: {
            label: "Leading graphic",
            type: "select",
            defaultValue: "none",
            options: [...aA, ...aD],
            getOptions: (e) => (av(e) ? aD : aA),
            isVisible: (e) => ax(e) || "info" === e.type || av(e),
        },
        dismissible: {
            label: "Dismissible",
            hint: "Only critical banners can turn this off.",
            type: "boolean",
            defaultValue: !0,
            isVisible: (e) => af(e) && "critical" === e.type,
        },
        primaryAction: { label: "Primary button", hint: "Leave empty for no buttons.", type: "text", defaultValue: "" },
        primaryActionIcon: { label: "Primary button icon", type: "boolean", defaultValue: !1, isVisible: ag },
        secondaryAction: { label: "Secondary button", type: "text", defaultValue: "", isVisible: ag },
        actionLoading: { label: "Primary button loading", type: "boolean", defaultValue: !1, isVisible: ag },
        countdown: {
            label: "Countdown",
            hint: "A time-limited offer timer.",
            type: "boolean",
            defaultValue: !1,
            isVisible: ax,
        },
        countdownAppearance: {
            label: "Countdown style",
            type: "select",
            defaultValue: "timer",
            options: [
                { label: "Timer", value: "timer" },
                { label: "Days left", value: "days-left" },
            ],
            isVisible: aj,
        },
        countdownShowDays: {
            label: "Countdown days",
            hint: "Splits days out of the hours.",
            type: "boolean",
            defaultValue: !1,
            isVisible: aV,
        },
        countdownShowSeconds: { label: "Countdown seconds", type: "boolean", defaultValue: !1, isVisible: aV },
    };
var aL = a(329921),
    aR = a(821609),
    aB = a(35481);
let aP = ["primary", "notification", "neutral", "active"],
    az = ["xs", "sm", "md", "lg"];
function aO() {
    return (0, n.jsxs)("div", {
        className: aB.Vg,
        children: [
            (0, n.jsx)("span", {}),
            az.map((e) => (0, n.jsx)(d.E, { variant: "body-xs/semibold", color: "text-subtle", children: e }, e)),
            aP.map((e) =>
                (0, n.jsxs)(
                    o.Fragment,
                    {
                        children: [
                            (0, n.jsx)(d.E, { variant: "body-xs/semibold", color: "text-subtle", children: e }),
                            az.map((l) =>
                                (0, n.jsx)(
                                    "span",
                                    { className: aB.Hn, children: (0, n.jsx)(aL.N, { variant: e, size: l }) },
                                    l,
                                ),
                            ),
                        ],
                    },
                    e,
                ),
            ),
        ],
    });
}
let a$ = {
    title: "Indicator Dot",
    stories: [
        {
            name: "Indicator Dot",
            id: "indicator-dot",
            component: function (e) {
                let { variant: l, size: a, cutout: t, ariaLabel: o } = e;
                return (0, n.jsx)(aL.N, {
                    variant: l,
                    size: a,
                    cutout: "none" === t ? void 0 : t,
                    "aria-label": null != o && "" !== o ? o : void 0,
                });
            },
            docs: "https://design.discord.tools/components/web/indicator-dot",
            controls: {
                variant: {
                    label: "Variant",
                    type: "select",
                    defaultValue: "primary",
                    options: [
                        { label: "Primary", value: "primary" },
                        { label: "Notification", value: "notification" },
                        { label: "Neutral", value: "neutral" },
                        { label: "Active", value: "active" },
                    ],
                },
                size: {
                    label: "Size",
                    type: "select",
                    defaultValue: "md",
                    options: [
                        { label: "XS (4px)", value: "xs" },
                        { label: "SM (6px)", value: "sm" },
                        { label: "MD (8px)", value: "md" },
                        { label: "LG (10px)", value: "lg" },
                    ],
                },
                cutout: {
                    label: "Cutout",
                    type: "select",
                    defaultValue: "none",
                    options: [
                        { label: "None", value: "none" },
                        { label: "Base Lower", value: "base-lower" },
                    ],
                },
                ariaLabel: { label: "Aria Label", type: "text", defaultValue: void 0 },
            },
        },
        {
            name: "Indicator Dot (All)",
            id: "indicator-dot-all",
            component: function () {
                return (0, n.jsx)("div", {
                    className: aB.XP,
                    children: [G.NJ.LIGHT, G.NJ.DARK].map((e) =>
                        (0, n.jsx)(
                            aR.N,
                            {
                                theme: e,
                                children: (e) =>
                                    (0, n.jsx)("div", { className: r()(e, aB.MT), children: (0, n.jsx)(aO, {}) }),
                            },
                            e,
                        ),
                    ),
                });
            },
            docs: "https://design.discord.tools/components/web/indicator-dot",
        },
    ],
};
var aG = a(146587);
let aF = {
    type: {
        label: "Type",
        type: "select",
        defaultValue: "critical",
        options: ["info", "success", "warning", "critical"].map((e) => ({ label: e, value: e })),
    },
    text: {
        label: "Message",
        type: "text",
        defaultValue: "Something went wrong. Please try again, or reach out to support if it keeps happening.",
    },
    withLink: { label: "Message: use real copy with a link", type: "boolean", defaultValue: !1 },
    hidden: { label: "Hidden", type: "boolean", defaultValue: !1 },
    title: { label: "Title (empty for none)", type: "text", defaultValue: "Notice title" },
    dismissable: { label: "Dismissable", type: "boolean", defaultValue: !0 },
    ctaText: { label: "CTA text (empty for none)", type: "text", defaultValue: "Take action" },
    ctaLoading: { label: "CTA loading", type: "boolean", defaultValue: !1 },
    role: {
        label: "Role (screen reader behavior)",
        type: "select",
        defaultValue: "alert",
        options: [
            { label: "alert (announce immediately)", value: "alert" },
            { label: "status (announce when idle)", value: "status" },
            { label: "none (no announcement)", value: "none" },
        ],
    },
};
var aq = a(935063),
    aH = a(307301),
    a_ = a(683438),
    aU = a(103557),
    aW = a(404778),
    aX = a(34011),
    aZ = a(193885),
    aY = a(584454);
let aK = [
        { id: "strength", label: "Strength", icon: aq.AtIcon },
        { id: "wisdom", label: "Wisdom", icon: { type: "role", color: b.A.unsafe_rawColors.BRAND_500.css } },
        { id: "charisma", label: "Charisma" },
        { id: "intelligence", label: "Intelligence" },
        { id: "dexterity", label: "Dexterity" },
        { id: "constitution", label: "Constitution" },
    ],
    aQ = {
        title: "Input Components",
        stories: [
            {
                name: "TextInput",
                component: function (e) {
                    let { leading: l, trailing: a, ...t } = e,
                        [i, r] = o.useState(""),
                        [s, d] = o.useState(aK),
                        u = o.useCallback(
                            (e) => {
                                d(s.filter((l) => !e.has(l.id)));
                            },
                            [s],
                        );
                    return (0, n.jsxs)(c.B, {
                        gap: 16,
                        children: [
                            (0, n.jsx)(eX.k, {
                                ...t,
                                value: i,
                                onChange: r,
                                leading: (function (e) {
                                    switch (e) {
                                        case "tags":
                                            return { type: "tags", label: "Tags", items: s, onRemove: u };
                                        case "icon":
                                            return { icon: aq.AtIcon, onClick: G.tE, "aria-label": "At" };
                                        case "text":
                                            return "https://discord.gg/";
                                        default:
                                            return;
                                    }
                                })(l),
                                trailing:
                                    "icon" === a
                                        ? { icon: aH.PlusSmallIcon, onClick: G.tE, "aria-label": "At" }
                                        : void 0,
                                maxLength: 500,
                            }),
                            "tags" === l
                                ? (0, n.jsx)(p.$, {
                                      text: "Reset Tags",
                                      size: "sm",
                                      variant: "secondary",
                                      onClick: () => d(aK),
                                  })
                                : null,
                        ],
                    });
                },
                id: "text-input",
                controls: {
                    type: {
                        label: "Input Type",
                        type: "select",
                        defaultValue: "text",
                        options: [
                            { label: "Text", value: "text" },
                            { label: "Password", value: "password" },
                            { label: "Email", value: "email" },
                        ],
                    },
                    label: { label: "Label", type: "text", defaultValue: "Example Label" },
                    hideLabel: { label: "Hide Label", type: "boolean", defaultValue: !1 },
                    description: { label: "Description", type: "text", defaultValue: "This is an example description" },
                    required: { label: "Required", type: "boolean", defaultValue: !1 },
                    placeholder: { label: "Placeholder", type: "text", defaultValue: "Enter some text..." },
                    error: { label: "Error Message", type: "text", defaultValue: void 0 },
                    helperText: { label: "Helper Text", type: "text", defaultValue: void 0 },
                    minLength: { label: "Min Length", type: "number", defaultValue: 0 },
                    showCharacterCount: { label: "Show Character Count", type: "boolean", defaultValue: !1 },
                    clearable: { label: "Clearable", type: "boolean", defaultValue: !1 },
                    disabled: { label: "Disabled", type: "boolean", defaultValue: !1 },
                    readOnly: { label: "Read Only", type: "boolean", defaultValue: !1 },
                    leading: {
                        label: "Leading",
                        type: "select",
                        defaultValue: "none",
                        options: [
                            { label: "None", value: "none" },
                            { label: "Tags", value: "tags" },
                            { label: "Icon", value: "icon" },
                            { label: "Text", value: "text" },
                        ],
                    },
                    trailing: {
                        label: "Trailing",
                        type: "select",
                        defaultValue: "none",
                        options: [
                            { label: "None", value: "none" },
                            { label: "Icon", value: "icon" },
                        ],
                    },
                },
            },
            {
                name: "SearchBar",
                component: function (e) {
                    let [l, a] = o.useState("");
                    return (0, n.jsx)(a_.I, {
                        ...e,
                        query: l,
                        onChange: a,
                        onClear: e.clearable ? () => a("") : void 0,
                    });
                },
                id: "search-bar",
                controls: {
                    placeholder: { label: "Placeholder", type: "text", defaultValue: "Search..." },
                    size: {
                        label: "Size",
                        type: "select",
                        defaultValue: "md",
                        options: [
                            { label: "Small", value: "sm" },
                            { label: "Medium", value: "md" },
                        ],
                    },
                    clearable: { label: "Clearable", type: "boolean", defaultValue: !1 },
                    disabled: { label: "Disabled", type: "boolean", defaultValue: !1 },
                },
            },
            {
                name: "TextArea",
                id: "text-area",
                component: function (e) {
                    let [l, a] = o.useState("");
                    return (0, n.jsx)(aU.f, { ...e, value: l, onChange: a });
                },
                controls: {
                    label: { label: "Label", type: "text", defaultValue: "Example Label" },
                    hideLabel: { label: "Hide Label", type: "boolean", defaultValue: !1 },
                    required: { label: "Required", type: "boolean", defaultValue: !1 },
                    description: { label: "Description", type: "text", defaultValue: "This is an example description" },
                    helperText: { label: "Helper Text", type: "text", defaultValue: void 0 },
                    placeholder: { label: "Placeholder", type: "text", defaultValue: "Enter your message..." },
                    error: { label: "Error Message", type: "text", defaultValue: void 0 },
                    rows: { label: "Rows", type: "number", defaultValue: 3 },
                    autosize: { label: "Autosize", type: "boolean", defaultValue: !1 },
                    maxLength: { label: "Max Length", type: "number", defaultValue: 1e3 },
                    showCharacterCount: { label: "Show Character Count", type: "boolean", defaultValue: !1 },
                    disabled: { label: "Disabled", type: "boolean", defaultValue: !1 },
                },
            },
            {
                name: "EditableText",
                id: "editable-text",
                component: function (e) {
                    let { error: l, layout: a, maxRows: t, multiline: i, showAccessory: r, size: s, ...u } = e,
                        [b, m] = o.useState("Name"),
                        [h, y] = o.useState(null),
                        [f, x] = o.useState(0),
                        v = (0, n.jsx)(aX.w, {
                            ...u,
                            label: "Editable text",
                            error: "" === l ? void 0 : l,
                            maxRows: i ? t : void 0,
                            multiline: i,
                            onChange: m,
                            onCommit: y,
                            size: "content" === s ? void 0 : s,
                            trailing: r
                                ? {
                                      icon: aZ.PaintbrushThinIcon,
                                      "aria-label": "Example accessory",
                                      onClick: () => x((e) => e + 1),
                                  }
                                : void 0,
                            value: b,
                        }),
                        g = (0, n.jsx)(d.E, { variant: "body-sm/normal", children: "Neighbor" });
                    return (0, n.jsxs)(c.B, {
                        gap: 16,
                        children: [
                            (0, n.jsx)(d.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children:
                                    "Change the parent layout and field options to check sizing and feedback. Enter commits single-line input; Escape restores the value from focus.",
                            }),
                            (0, n.jsxs)(c.B, {
                                direction: "horizontal",
                                wrap: !0,
                                gap: 8,
                                children: [
                                    (0, n.jsx)(p.$, {
                                        text: "Short text",
                                        size: "sm",
                                        variant: "secondary",
                                        onClick: () => m("Name"),
                                    }),
                                    (0, n.jsx)(p.$, {
                                        text: "Long text",
                                        size: "sm",
                                        variant: "secondary",
                                        onClick: () => m("W".repeat(32)),
                                    }),
                                    (0, n.jsx)(p.$, {
                                        text: "Empty text",
                                        size: "sm",
                                        variant: "secondary",
                                        onClick: () => m(""),
                                    }),
                                    (0, n.jsx)(p.$, {
                                        text: "Multiple lines",
                                        size: "sm",
                                        variant: "secondary",
                                        disabled: !i,
                                        onClick: () => m("Line 1\nLine 2\nLine 3\nLine 4"),
                                    }),
                                ],
                            }),
                            "block" === a
                                ? (0, n.jsxs)("div", { children: [v, g] })
                                : (0, n.jsxs)(c.B, {
                                      direction: "row" === a ? "horizontal" : "vertical",
                                      align: "row" === a ? "start" : "stretch",
                                      children: [v, g],
                                  }),
                            (0, n.jsx)(d.E, {
                                variant: "body-sm/normal",
                                role: "status",
                                children: null == h ? "No commits" : `Last committed value: ${JSON.stringify(h)}`,
                            }),
                            r
                                ? (0, n.jsxs)(d.E, { variant: "body-sm/normal", children: ["Accessory clicks: ", f] })
                                : null,
                        ],
                    });
                },
                controls: {
                    layout: {
                        label: "Parent layout",
                        type: "select",
                        defaultValue: "row",
                        options: [
                            { label: "Flex row", value: "row" },
                            { label: "Flex column", value: "column" },
                            { label: "Block", value: "block" },
                        ],
                    },
                    fullWidth: { label: "Full width", type: "boolean", defaultValue: !1 },
                    size: {
                        label: "Control height",
                        type: "select",
                        defaultValue: "sm",
                        options: [
                            { label: "Content", value: "content" },
                            { label: "Small", value: "sm" },
                            { label: "Medium", value: "md" },
                        ],
                    },
                    hideLabel: { label: "Hide label", type: "boolean", defaultValue: !0 },
                    placeholder: { label: "Placeholder", type: "text", defaultValue: "Add text" },
                    helperText: { label: "Helper text", type: "text", defaultValue: void 0 },
                    error: { label: "Error message", type: "text", defaultValue: void 0 },
                    minLength: { label: "Minimum length", type: "number", defaultValue: 1, minValue: 0 },
                    maxLength: { label: "Maximum length", type: "number", defaultValue: 32, minValue: 0 },
                    multiline: { label: "Multiline", type: "boolean", defaultValue: !1 },
                    maxRows: { label: "Maximum visible rows", type: "number", defaultValue: 3, minValue: 1 },
                    showAccessory: { label: "Trailing accessory", type: "boolean", defaultValue: !1 },
                    disabled: { label: "Disabled", type: "boolean", defaultValue: !1 },
                    readOnly: { label: "Read only", type: "boolean", defaultValue: !1 },
                },
            },
            {
                name: "NumberInput",
                id: "number-input",
                component: function (e) {
                    let [l, a] = o.useState(0);
                    return (0, n.jsx)(aY.Q, { ...e, value: l, onChange: a });
                },
                controls: {
                    label: { label: "Label", type: "text", defaultValue: "Example Label" },
                    hideLabel: { label: "Hide Label", type: "boolean", defaultValue: !1 },
                    description: { label: "Description", type: "text", defaultValue: "This is an example description" },
                    required: { label: "Required", type: "boolean", defaultValue: !1 },
                    placeholder: { label: "Placeholder", type: "text", defaultValue: "Enter a number..." },
                    error: { label: "Error Message", type: "text", defaultValue: void 0 },
                    helperText: { label: "Helper Text", type: "text", defaultValue: void 0 },
                    min: { label: "Min", type: "number", defaultValue: void 0 },
                    max: { label: "Max", type: "number", defaultValue: void 0 },
                    step: { label: "Step", type: "number", defaultValue: 1 },
                    mode: {
                        label: "Mode",
                        type: "select",
                        defaultValue: "integer",
                        options: [
                            { label: "Integer", value: "integer" },
                            { label: "Decimal", value: "decimal" },
                        ],
                    },
                    clearable: { label: "Clearable", type: "boolean", defaultValue: !1 },
                    disabled: { label: "Disabled", type: "boolean", defaultValue: !1 },
                    readOnly: { label: "Read Only", type: "boolean", defaultValue: !1 },
                },
            },
            {
                name: "Input Collection",
                id: "input-collection",
                component: function (e) {
                    let {
                            label: l,
                            hideLabel: a,
                            description: t,
                            required: o,
                            error: i,
                            disabled: r,
                            placeholder: s,
                            value: d = "",
                            readOnly: u,
                            helperText: p,
                            successMessage: b,
                            showCharacterCount: m,
                        } = e,
                        h = {
                            label: l,
                            hideLabel: a,
                            description: t,
                            required: o,
                            value: d,
                            error: i,
                            disabled: r,
                            placeholder: s,
                            readOnly: u,
                            helperText: p,
                            showCharacterCount: m,
                            successMessage: b,
                        };
                    return (0, n.jsxs)(c.B, {
                        gap: 24,
                        children: [
                            (0, n.jsxs)(at.n, {
                                label: "Text Input",
                                children: [
                                    (0, n.jsx)(eX.k, { ...h }),
                                    (0, n.jsx)(eX.k, { ...h, clearable: !0 }),
                                    (0, n.jsx)(eX.k, {
                                        ...h,
                                        leading: { icon: aq.AtIcon, onClick: G.tE, "aria-label": "At" },
                                    }),
                                    (0, n.jsx)(eX.k, { ...h, leading: aq.AtIcon }),
                                    (0, n.jsx)(eX.k, { ...h, leading: "https://discord.gg/" }),
                                    (0, n.jsx)(eX.k, {
                                        ...h,
                                        trailing: { icon: aq.AtIcon, onClick: G.tE, "aria-label": "At" },
                                    }),
                                    (0, n.jsx)(eX.k, { ...h, trailing: aq.AtIcon }),
                                    (0, n.jsx)(eX.k, {
                                        ...h,
                                        leading: { type: "tags", label: "Tags", items: aK.slice(0, 3) },
                                    }),
                                ],
                            }),
                            (0, n.jsx)(aW.c, {}),
                            (0, n.jsxs)(at.n, {
                                label: "Search Bar",
                                children: [
                                    (0, n.jsx)(a_.I, { query: d, onChange: G.tE, disabled: r, placeholder: s }),
                                    (0, n.jsx)(a_.I, {
                                        query: d,
                                        onChange: G.tE,
                                        size: "sm",
                                        disabled: r,
                                        placeholder: s,
                                    }),
                                ],
                            }),
                            (0, n.jsx)(aW.c, {}),
                            (0, n.jsx)(at.n, { label: "Text Area", children: (0, n.jsx)(aU.f, { ...h }) }),
                        ],
                    });
                },
                controls: {
                    value: { label: "Value", type: "text", defaultValue: "" },
                    placeholder: { label: "Placeholder", type: "text", defaultValue: "Enter some text..." },
                    label: { label: "Label", type: "text", defaultValue: "Example Label" },
                    hideLabel: { label: "Hide Label", type: "boolean", defaultValue: !1 },
                    description: { label: "Description", type: "text", defaultValue: "This is an example description" },
                    required: { label: "Required", type: "boolean", defaultValue: !1 },
                    error: { label: "Error Message", type: "text", defaultValue: void 0 },
                    successMessage: { label: "Success Message", type: "text", defaultValue: void 0 },
                    helperText: { label: "Helper Text", type: "text", defaultValue: void 0 },
                    showCharacterCount: { label: "Show Character Count", type: "boolean", defaultValue: !1 },
                    disabled: { label: "Disabled", type: "boolean", defaultValue: !1 },
                    readOnly: { label: "Read Only", type: "boolean", defaultValue: !1 },
                },
            },
        ],
    };
a(321073);
var aJ = a(3265),
    a0 = a(224640),
    a1 = a(430993),
    a2 = a(276293),
    a4 = a(189213),
    a3 = a(890497),
    a5 = a(772707),
    a8 = a(347704),
    a6 = a(192308),
    a7 = a(116833),
    a9 = a(521489),
    te = a(314116);
let tl = "/assets/f66ae7bb8510ab4f.svg";
function ta() {
    return (0, n.jsx)(d.E, {
        variant: "body-sm/normal",
        color: "text-subtle",
        children: "Lost access to your radness? Talk to your radness provider to refresh your aura.",
    });
}
function tt(e) {
    let { setIsSafetyAccepted: l, setIsHelmetSelected: a } = e,
        [t, i] = o.useState([]),
        r = [
            { label: "I am wearing a helmet", value: "helmet" },
            { label: "I know where to find my personal flotation device", value: "pfd" },
            { label: "I completed the safety training", value: "training" },
        ];
    return (
        o.useEffect(() => {
            (l(t.length === r.length), a(t.includes("helmet")));
        }, [t, r.length, l, a]),
        (0, n.jsx)(lA.$, { label: "Safety checklist", options: r, selectedValues: t, onChange: i })
    );
}
function tn(e) {
    let { setIsPasscodeValid: l } = e,
        [a, t] = o.useState("");
    return (0, n.jsx)(eX.k, {
        placeholder: "Enter your passcode...",
        value: a,
        onChange: function (e) {
            (t(e), l(e.length > 0));
        },
    });
}
function to(e) {
    let {
            callbackDelay: l,
            failOnNext: a,
            failOnComplete: t,
            onCompleteAlert: i,
            onNextAlert: r,
            customErrorNotice: s,
            errorNoticeType: d,
            ...u
        } = e,
        [c, p] = o.useState("intro"),
        [b, m] = o.useState(!1),
        [h, y] = o.useState(!1),
        [f, x] = o.useState(!1),
        [v, g] = o.useState(null),
        j = o.useCallback(async () => {
            if (
                (g(null),
                l > 0 && (await new Promise((e) => setTimeout(e, 1e3 * l))),
                r && alert("onNext callback fired"),
                a)
            ) {
                if ("" !== s.trim())
                    return (g({ message: s, type: d, role: "critical" === d ? "alert" : "status" }), !1);
                throw Error("onNext failed");
            }
            return !0;
        }, [l, a, r, s, d]),
        V = o.useCallback(async () => {
            if (
                (g(null),
                l > 0 && (await new Promise((e) => setTimeout(e, 1e3 * l))),
                i && alert("onComplete callback fired"),
                t)
            ) {
                if ("" !== s.trim())
                    throw (
                        g({ message: s, type: d, role: "critical" === d ? "alert" : "status" }), Error("Custom error")
                    );
                throw Error("onComplete failed");
            }
        }, [l, t, i, s, d]),
        C = [
            {
                stepKey: "intro",
                modalProps: {
                    title: "Verify radness",
                    subtitle: "To verify your radness, we need to ask you a few deep and personal questions.",
                    notice: v ?? void 0,
                },
                body: (0, n.jsx)(ta, {}),
                nextButtonProps: { text: "Verify" },
                onNext: j,
            },
            {
                stepKey: "safety",
                modalProps: {
                    title: "Safety first",
                    subtitle:
                        "Before we get started verifying your radness, we need to make sure you're safe and sound.",
                    notice:
                        null != v
                            ? v
                            : f
                              ? {
                                    message: "Great job, helmets are important for protecting your brain!",
                                    type: "warning",
                                    role: "status",
                                }
                              : void 0,
                },
                body: (0, n.jsx)(tt, { setIsSafetyAccepted: m, setIsHelmetSelected: x }),
                nextEnabled: b,
                onNext: j,
            },
            {
                stepKey: "passcode",
                modalProps: {
                    title: "Enter passcode",
                    subtitle: "Enter your passcode to complete the radness verification process.",
                    notice: v ?? void 0,
                },
                body: (0, n.jsx)(tn, { setIsPasscodeValid: y }),
                nextButtonProps: { text: "Verify passcode" },
                nextEnabled: h,
            },
        ],
        S = C.slice(1).map((e) => e.stepKey);
    return (0, n.jsx)(a8.t, { steps: C, currentStepKey: c, numberedSteps: S, onStepChange: p, onComplete: V, ...u });
}
let ti = {
    title: "Modal",
    stories: [
        {
            name: "Modal",
            id: "modal",
            docs: "https://design.discord.tools/components/web/modals/modal",
            component: function (e) {
                let { showPreview: l, showInput: a, subtitleIcon: t, ...o } = e,
                    i = t ? { text: o.subtitle ?? "Default subtitle", leadingIcon: a2.TextIcon } : o.subtitle;
                return (0, n.jsxs)(c.B, {
                    gap: 16,
                    align: "center",
                    children: [
                        (0, n.jsx)(d.E, {
                            variant: "body-md/normal",
                            children: "Click the button below to open the modal",
                        }),
                        (0, n.jsx)(p.$, {
                            variant: "primary",
                            text: "Open Modal",
                            onClick: () =>
                                (0, a6.qf)(
                                    (e) =>
                                        (0, n.jsx)(a4.a, {
                                            ...e,
                                            ...o,
                                            title: o.title,
                                            subtitle: i,
                                            input: a
                                                ? (0, n.jsx)(a_.I, {
                                                      placeholder: "Search...",
                                                      onChange: () => {},
                                                      query: "",
                                                  })
                                                : void 0,
                                            preview: l
                                                ? (0, n.jsxs)(c.B, {
                                                      gap: 8,
                                                      children: [
                                                          (0, n.jsx)(d.E, {
                                                              variant: "body-lg/semibold",
                                                              children: "Preview Content",
                                                          }),
                                                          (0, n.jsx)(d.E, {
                                                              variant: "body-md/normal",
                                                              color: "text-subtle",
                                                              children:
                                                                  "This is preview content that appears in the modal footer.",
                                                          }),
                                                      ],
                                                  })
                                                : void 0,
                                            actions: [
                                                { variant: "secondary", text: "Cancel", onClick: e.onClose },
                                                { variant: "primary", text: "Submit", onClick: e.onClose },
                                            ],
                                            children: (0, n.jsxs)(c.B, {
                                                gap: 16,
                                                children: [
                                                    (0, n.jsx)(a3.Z, {
                                                        maxOptionsVisible: 10,
                                                        label: "Example Select",
                                                        selectionMode: "multiple",
                                                        options: [
                                                            { label: "Option 1", value: "option1", id: "option1" },
                                                            { label: "Option 2", value: "option2", id: "option2" },
                                                            { label: "Option 3", value: "option3", id: "option3" },
                                                            { label: "Option 4", value: "option4", id: "option4" },
                                                            { label: "Option 5", value: "option5", id: "option5" },
                                                            { label: "Option 6", value: "option6", id: "option6" },
                                                            { label: "Option 7", value: "option7", id: "option7" },
                                                            { label: "Option 8", value: "option8", id: "option8" },
                                                        ],
                                                        onSelectionChange: () => {},
                                                    }),
                                                    (0, n.jsx)(eX.k, {
                                                        label: "Example Input",
                                                        placeholder: "Enter some text...",
                                                    }),
                                                    (0, n.jsx)(d.E, {
                                                        variant: "body-md/normal",
                                                        children:
                                                            "This is the main content area of the modal. You can place any content here.",
                                                    }),
                                                ],
                                            }),
                                        }),
                                    { dismissable: o.dismissable },
                                ),
                        }),
                    ],
                });
            },
            controls: {
                title: { label: "Title", type: "text", defaultValue: "Example Modal" },
                subtitle: { label: "Subtitle", type: "text", defaultValue: "This is a modal subtitle" },
                subtitleIcon: { label: "Subtitle Icon", type: "boolean", defaultValue: !1 },
                size: {
                    label: "Size",
                    type: "select",
                    defaultValue: "md",
                    options: [
                        { label: "Small", value: "sm" },
                        { label: "Medium", value: "md" },
                    ],
                },
                showInput: { label: "Show Search Input", type: "boolean", defaultValue: !1 },
                showPreview: { label: "Show Preview", type: "boolean", defaultValue: !1 },
                dismissable: { label: "Dismissable", type: "boolean", defaultValue: !0 },
            },
        },
        {
            name: "ConfirmModal [Alpha]",
            id: "confirm-modal",
            component: function (e) {
                let { cancelText: l, confirmDelay: a, confirmError: t, subtitle: i, formatSubtitle: r, ...s } = e,
                    u = o.useMemo(
                        () =>
                            r
                                ? (function (e) {
                                      let l,
                                          a = [],
                                          t = 0,
                                          o = /\*\*(.+?)\*\*/g,
                                          i = 0;
                                      for (; null !== (l = o.exec(e));)
                                          (l.index > t && a.push(e.substring(t, l.index)),
                                              a.push((0, n.jsx)("strong", { children: l[1] }, i++)),
                                              (t = o.lastIndex));
                                      return (t < e.length && a.push(e.substring(t)), a.length > 0 ? a : e);
                                  })(i)
                                : i,
                        [i, r],
                    );
                return (0, n.jsxs)(c.B, {
                    gap: 16,
                    align: "center",
                    children: [
                        (0, n.jsx)(d.E, {
                            variant: "body-md/normal",
                            children: "Click the button below to open the confirm modal",
                        }),
                        (0, n.jsx)(p.$, {
                            variant: "primary",
                            text: "Open Confirm Modal",
                            onClick: () =>
                                (0, te.A)({
                                    ...s,
                                    subtitle: u,
                                    cancelText: "" === l ? void 0 : l,
                                    onConfirm: async (e) => {
                                        try {
                                            if ((await new Promise((e) => setTimeout(e, 1e3 * a)), t))
                                                throw Error("Confirm error");
                                        } catch (l) {
                                            throw (
                                                e("Something went wrong reticulating splines. Please try again later."),
                                                l
                                            );
                                        }
                                    },
                                }),
                        }),
                    ],
                });
            },
            controls: {
                title: { label: "Title", type: "text", defaultValue: "Reticulate splines" },
                subtitle: {
                    label: "Subtitle",
                    type: "text",
                    defaultValue: "Are you sure you want to permanently reticulate **Spliney McSplineface**?",
                },
                formatSubtitle: { label: "Format Subtitle (**bold**)", type: "boolean", defaultValue: !0 },
                confirmText: { label: "Confirm Text", type: "text", defaultValue: "Reticulate" },
                cancelText: { label: "Cancel Text", type: "text", defaultValue: "" },
                variant: {
                    label: "Variant",
                    type: "select",
                    defaultValue: "critical",
                    options: [
                        { label: "Primary", value: "primary" },
                        { label: "Critical", value: "critical" },
                    ],
                },
                confirmDelay: { label: "Confirm Delay (seconds)", type: "number", defaultValue: 0 },
                confirmError: { label: "Confirm Error", type: "boolean", defaultValue: !1 },
            },
        },
        {
            name: "ExpressiveModal",
            id: "expressive-modal",
            docs: "https://design.discord.tools/components/web/modals/expressive-modal",
            component: function (e) {
                let { graphic: l, subtitleIcon: t, ...i } = e,
                    r = t ? { text: i.subtitle ?? "Default subtitle", leadingIcon: a2.TextIcon } : i.subtitle,
                    s = o.useMemo(() => {
                        switch (l) {
                            case 0:
                                return { type: "image", src: tl };
                            case 1:
                                return {
                                    type: "lottie",
                                    lottie: () => a.e(995947).then(a.t.bind(a, 604902, 19)),
                                    aspectRatio: "6/4",
                                };
                            case 2:
                                return { type: "rive", rive: aJ.Q };
                            case 3:
                                return {
                                    type: "video",
                                    src: "https://cdn.discordapp.com/assets/content/06fafa729efafb6235e0ee9df9482566fa9e74b96a792a9265dca70113c71ab7.webm",
                                    fallbackImageSrc: tl,
                                    loop: !0,
                                    loopAt: 2.5,
                                };
                            case 4:
                                return {
                                    type: "dynamic",
                                    component: a7.DynamicGraphicComponent.DEMO,
                                    aspectRatio: "6/4",
                                    props: { text: "Dynamic Content" },
                                };
                            default:
                                return;
                        }
                    }, [l]);
                return (0, n.jsxs)(c.B, {
                    gap: 16,
                    align: "center",
                    children: [
                        (0, n.jsx)(d.E, {
                            variant: "body-md/normal",
                            children: "Click the button below to open the expressive modal",
                        }),
                        (0, n.jsx)(p.$, {
                            variant: "primary",
                            text: "Open ExpressiveModal",
                            onClick: () =>
                                (0, a6.qf)(
                                    (e) =>
                                        (0, n.jsx)(a5.k, {
                                            ...e,
                                            ...i,
                                            title: i.title,
                                            subtitle: r,
                                            graphic: s,
                                            actions: [
                                                { variant: "secondary", text: "Cancel", onClick: e.onClose },
                                                { variant: "primary", text: "Submit", onClick: e.onClose },
                                            ],
                                            children: (0, n.jsx)(c.B, {
                                                gap: 16,
                                                children: (0, n.jsx)(d.E, {
                                                    variant: "body-md/normal",
                                                    children:
                                                        "This is an expressive modal with a gradient background and optional badge.",
                                                }),
                                            }),
                                        }),
                                    { dismissable: i.dismissable },
                                ),
                        }),
                    ],
                });
            },
            controls: {
                title: { label: "Title", type: "text", defaultValue: "Expressive Modal" },
                subtitle: { label: "Subtitle", type: "text", defaultValue: "This modal has a gradient background" },
                subtitleIcon: { label: "Subtitle Icon", type: "boolean", defaultValue: !1 },
                gradientColor: {
                    label: "Gradient Color",
                    type: "select",
                    defaultValue: "purple",
                    options: [
                        { label: "Purple", value: "purple" },
                        { label: "Blue", value: "blue" },
                        { label: "Nitro Pink", value: "nitro-pink" },
                    ],
                },
                graphic: {
                    label: "Graphic",
                    type: "select",
                    defaultValue: 0,
                    options: [
                        { label: "Image", value: 0 },
                        { label: "Lottie", value: 1 },
                        { label: "Rive", value: 2 },
                        { label: "Looping Video", value: 3 },
                        { label: "Dynamic Content", value: 4 },
                    ],
                },
                badge: {
                    label: "Badge",
                    type: "select",
                    defaultValue: "new",
                    options: [
                        { label: "None", value: void 0 },
                        { label: "New", value: "new" },
                        { label: "Beta", value: "beta" },
                        { label: "Early Access", value: "early_access" },
                    ],
                },
                dismissable: { label: "Dismissable", type: "boolean", defaultValue: !0 },
            },
        },
        {
            name: "Dynamic Graphic Modal",
            id: "dynamic-graphic-modal",
            component: function (e) {
                let { dynamicText: l, ...t } = e,
                    o = {
                        type: "dynamic",
                        component: a7.DynamicGraphicComponent.DEMO,
                        aspectRatio: "6/4",
                        props: { text: l },
                    };
                return (0, n.jsxs)(c.B, {
                    gap: 16,
                    align: "center",
                    children: [
                        (0, n.jsx)(d.E, {
                            variant: "body-md/normal",
                            children:
                                "This example demonstrates the DynamicGraphic component rendering a React component inside the modal header.",
                        }),
                        (0, n.jsx)(p.$, {
                            variant: "primary",
                            text: "Open Dynamic Graphic Modal",
                            onClick: () =>
                                (0, a6.mM)(
                                    async () => {
                                        let { ExpressiveModal: e } = await a.e(304823).then(a.bind(a, 158954));
                                        return (l) =>
                                            (0, n.jsx)(e, {
                                                ...l,
                                                ...t,
                                                title: t.title,
                                                subtitle: t.subtitle,
                                                graphic: o,
                                                actions: [
                                                    { variant: "secondary", text: "Cancel", onClick: l.onClose },
                                                    { variant: "primary", text: "Submit", onClick: l.onClose },
                                                ],
                                                children: (0, n.jsx)(c.B, {
                                                    gap: 16,
                                                    children: (0, n.jsx)(d.E, {
                                                        variant: "body-md/normal",
                                                        children:
                                                            "The header above is rendered using a React component via DynamicGraphic, allowing for dynamic, interactive content in the modal header.",
                                                    }),
                                                }),
                                            });
                                    },
                                    { dismissable: t.dismissable },
                                ),
                        }),
                    ],
                });
            },
            controls: {
                title: { label: "Title", type: "text", defaultValue: "Dynamic Graphic Modal" },
                subtitle: {
                    label: "Subtitle",
                    type: "text",
                    defaultValue: "This modal uses a React component in the header",
                },
                dynamicText: { label: "Dynamic Text", type: "text", defaultValue: "Hello from DynamicGraphic!" },
                gradientColor: {
                    label: "Gradient Color",
                    type: "select",
                    defaultValue: "purple",
                    options: [
                        { label: "Purple", value: "purple" },
                        { label: "Blue", value: "blue" },
                        { label: "Nitro Pink", value: "nitro-pink" },
                    ],
                },
                badge: {
                    label: "Badge",
                    type: "select",
                    defaultValue: void 0,
                    options: [
                        { label: "None", value: void 0 },
                        { label: "New", value: "new" },
                        { label: "Beta", value: "beta" },
                        { label: "Early Access", value: "early_access" },
                    ],
                },
                dismissable: { label: "Dismissable", type: "boolean", defaultValue: !0 },
            },
        },
        {
            name: "LayerModal",
            id: "layer-modal",
            component: function (e) {
                let { ...l } = e;
                return (0, n.jsxs)(c.B, {
                    gap: 16,
                    align: "center",
                    children: [
                        (0, n.jsx)(d.E, {
                            variant: "body-md/normal",
                            children: "Click the button below to open the layer modal",
                        }),
                        (0, n.jsx)(p.$, {
                            variant: "primary",
                            text: "Open Layer Modal",
                            onClick: () =>
                                (0, a6.qf)((e) =>
                                    (0, n.jsx)(a9.N, {
                                        ...e,
                                        ...l,
                                        children: (0, n.jsx)(c.B, {
                                            gap: 16,
                                            children: (0, n.jsx)(d.E, {
                                                variant: "body-md/normal",
                                                children: "This is the layer modal content",
                                            }),
                                        }),
                                    }),
                                ),
                        }),
                    ],
                });
            },
        },
        {
            name: "MultiStepModal [Alpha]",
            id: "multi-step-modal",
            component: function (e) {
                let {
                    callbackDelay: l,
                    failOnNext: a,
                    failOnComplete: t,
                    onCompleteAlert: o,
                    onNextAlert: i,
                    customErrorNotice: r,
                    errorNoticeType: s,
                } = e;
                return (0, n.jsxs)(c.B, {
                    gap: 16,
                    align: "center",
                    children: [
                        (0, n.jsx)(d.E, {
                            variant: "body-md/normal",
                            children: "Click the button below to open the multi-step modal",
                        }),
                        (0, n.jsx)(p.$, {
                            variant: "primary",
                            text: "Open MultiStepModal",
                            onClick: () =>
                                (0, a6.qf)((e) =>
                                    (0, n.jsx)(to, {
                                        ...e,
                                        callbackDelay: l,
                                        failOnNext: a,
                                        failOnComplete: t,
                                        onCompleteAlert: o,
                                        onNextAlert: i,
                                        customErrorNotice: r,
                                        errorNoticeType: s,
                                    }),
                                ),
                        }),
                    ],
                });
            },
            controls: {
                callbackDelay: { label: "Delay Callbacks (seconds)", type: "number", defaultValue: 0 },
                failOnNext: { label: "Fail onNext", type: "boolean", defaultValue: !1 },
                failOnComplete: { label: "Fail onComplete", type: "boolean", defaultValue: !1 },
                onCompleteAlert: { label: "onComplete Alert", type: "boolean", defaultValue: !1 },
                onNextAlert: { label: "onNext Alert", type: "boolean", defaultValue: !1 },
                customErrorNotice: { label: "Custom Error Notice", type: "text", defaultValue: "" },
                errorNoticeType: {
                    label: "Error Notice Type",
                    type: "select",
                    defaultValue: "critical",
                    options: [
                        { label: "Critical", value: "critical" },
                        { label: "Warning", value: "warning" },
                        { label: "Info", value: "info" },
                        { label: "Success", value: "success" },
                    ],
                },
            },
        },
        {
            name: "BaseModal",
            id: "base-modal",
            component: function (e) {
                let { dismissable: l, tallContent: a, ...t } = e;
                return (0, n.jsxs)(c.B, {
                    gap: 16,
                    align: "center",
                    children: [
                        (0, n.jsx)(d.E, {
                            variant: "body-md/normal",
                            children: "Click the button below to open the base modal",
                        }),
                        (0, n.jsx)(p.$, {
                            variant: "primary",
                            text: "Open BaseModal",
                            onClick: () =>
                                (0, a6.qf)(
                                    (e) =>
                                        (0, n.jsx)(a0.d, {
                                            ...e,
                                            ...t,
                                            "aria-label": "Base Modal Example",
                                            children: (0, n.jsx)(a1.c, {
                                                children: (0, n.jsxs)(c.B, {
                                                    gap: 16,
                                                    children: [
                                                        (0, n.jsx)(d.E, {
                                                            variant: "body-lg/semibold",
                                                            children: "BaseModal Content",
                                                        }),
                                                        (0, n.jsx)(d.E, {
                                                            variant: "body-md/normal",
                                                            children:
                                                                "This is the raw BaseModal container. It provides the modal chrome (animation, sizing, padding, focus management) without any opinionated header, body, or action bar layout.",
                                                        }),
                                                        a
                                                            ? Array.from({ length: 20 }, (e, l) =>
                                                                  (0, n.jsxs)(
                                                                      d.E,
                                                                      {
                                                                          variant: "body-md/normal",
                                                                          children: [
                                                                              "Item ",
                                                                              l + 1,
                                                                              " \u2014 This is filler content to demonstrate overflow and scrolling behavior.",
                                                                          ],
                                                                      },
                                                                      l,
                                                                  ),
                                                              )
                                                            : null,
                                                    ],
                                                }),
                                            }),
                                        }),
                                    { dismissable: l },
                                ),
                        }),
                    ],
                });
            },
            controls: {
                size: {
                    label: "Size",
                    type: "select",
                    defaultValue: "md",
                    options: [
                        { label: "Small", value: "sm" },
                        { label: "Medium", value: "md" },
                        { label: "Large", value: "lg" },
                        { label: "Extra Large", value: "xl" },
                        { label: "Extra Extra Large", value: "xxl" },
                    ],
                },
                paddingSize: {
                    label: "Padding Size",
                    type: "select",
                    defaultValue: "sm",
                    options: [
                        { label: "Small (24px)", value: "sm" },
                        { label: "Large (32px)", value: "lg" },
                    ],
                },
                animationVariant: {
                    label: "Animation Variant",
                    type: "select",
                    defaultValue: "default",
                    options: [
                        { label: "Default", value: "default" },
                        { label: "Subtle", value: "subtle" },
                    ],
                },
                fullScreenOnMobile: { label: "Full Screen on Mobile", type: "boolean", defaultValue: !0 },
                role: {
                    label: "Role",
                    type: "select",
                    defaultValue: "dialog",
                    options: [
                        { label: "Dialog", value: "dialog" },
                        { label: "Alert Dialog", value: "alertdialog" },
                    ],
                },
                maxHeight: {
                    label: "Max Height",
                    type: "select",
                    defaultValue: "default",
                    options: [
                        { label: "Default", value: "default" },
                        { label: "Viewport", value: "viewport" },
                    ],
                },
                dismissable: { label: "Dismissable", type: "boolean", defaultValue: !0 },
                tallContent: { label: "Tall Content", type: "boolean", defaultValue: !1 },
            },
        },
    ],
};
var tr = a(895607),
    ts = a.n(tr),
    td = a(43105),
    tu = a(206248),
    tc = a(566345),
    tp = a(499462),
    tb = a(913183),
    tm = a(916845),
    th = a(627330),
    ty = a(489387);
function tf(e) {
    let {
            steps: l,
            caretConfig: a = { align: "center" },
            size: t = "md",
            onStepChange: i,
            onRequestClose: s,
            popoverRef: u,
            shouldShow: c,
            position: b,
            ...m
        } = e,
        [h, y] = o.useState(0);
    (o.useEffect(() => {
        c && y(0);
    }, [c]),
        o.useEffect(() => {
            i?.(h);
        }, [h, i]));
    let f = l[h],
        x = h + 1 === l.length,
        v = o.useCallback(() => {
            (f?.onCta?.(), x ? s?.() : y((e) => e + 1));
        }, [f, x, s]),
        g = o.useCallback(() => {
            s?.();
        }, [s]),
        j = o.useCallback(() => {
            s?.();
        }, [s]);
    if (!c || null == f) return null;
    let V = {
            text: f.action?.text ?? (x ? aG.intl.string(aG.t.i4jeWR) : aG.intl.string(aG.t.PDTjLN)),
            variant: f.action?.variant ?? "primary",
            onClick: v,
            ...f.action,
        },
        C = {
            targetElementRef: m.targetElementRef,
            hasVideo: m.hasVideo,
            scrollBehavior: m.scrollBehavior,
            position: b,
            shouldShow: c,
            onRequestClose: g,
            gradientColor: f.gradientColor,
            caretConfig: a,
            ...("edge" === m.alignmentStrategy
                ? { alignmentStrategy: "edge", align: m.align }
                : { alignmentStrategy: "trigger-center" }),
        };
    return (0, n.jsx)(tp.x0, {
        ...C,
        children: (0, n.jsxs)("div", {
            ref: u,
            children: [
                (0, n.jsx)(tm.q, { onClick: j, variant: null != f.gradientColor ? "color-mix" : void 0 }),
                null != f.graphic &&
                    (0, n.jsx)("div", {
                        className: r()(ty.graphic, { [ty[`graphic--${t}`]]: null != t }),
                        children: (0, n.jsx)(tc.v, { ...(0, tp.ss)(f.graphic, t) }),
                    }),
                (0, n.jsx)(th.D, { title: f.title, body: f.body, badge: f.badge, textLink: f.textLink }),
                (0, n.jsx)("div", {
                    className: ty.actionBar,
                    children: (0, n.jsxs)("div", {
                        className: ty.multistepActionLayout,
                        children: [
                            (0, n.jsx)(d.E, {
                                variant: "body-xs/normal",
                                className: ty.multistepIndicator,
                                children: aG.intl.formatToPlainString(aG.t.rO31eY, {
                                    count: h + 1,
                                    totalSteps: l.length,
                                }),
                            }),
                            (0, n.jsx)(p.$, { size: "sm", ...V }),
                        ],
                    }),
                }),
                (0, n.jsx)(tb.F, {}),
            ],
        }),
    });
}
var tx = a(217838);
let tv = {
    title: "Popover",
    stories: [
        {
            name: "Popover",
            id: "popover",
            docs: "https://design.discord.tools/components/web/popover",
            component: function (e) {
                let {
                        showAsset: l,
                        showActions: a,
                        showTextLink: t,
                        caretAlign: i,
                        alignmentStrategy: r,
                        align: s,
                        size: d,
                        position: u,
                        ...c
                    } = e,
                    [b, m] = o.useState(!1),
                    h = o.useRef(null);
                return (0, n.jsxs)("div", {
                    style: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "400px" },
                    children: [
                        (0, n.jsx)(
                            td.A,
                            {
                                ...c,
                                position: u,
                                size: d,
                                align: s,
                                alignmentStrategy: r,
                                targetElementRef: h,
                                shouldShow: b,
                                onRequestClose: () => m(!1),
                                graphic: l
                                    ? {
                                          type: "image",
                                          src:
                                              "sm" === d
                                                  ? "https://cdn.discordapp.com/assets/content/7c8ee05f499cdf960d0b69208667276e8ca276aa2edcee6141d55e237d1ed5d2.svg"
                                                  : tx.A,
                                      }
                                    : void 0,
                                caretConfig: { align: i },
                                actions: a ? [{ text: "Close", onClick: () => m(!1) }] : void 0,
                                textLink: t
                                    ? { text: "Learn More", link: "https://discord.com", external: !0 }
                                    : void 0,
                            },
                            u,
                        ),
                        (0, n.jsx)(p.$, {
                            variant: "primary",
                            text: "Toggle Popover",
                            buttonRef: h,
                            onClick: () => m(!b),
                        }),
                    ],
                });
            },
            controls: {
                title: { label: "Title", type: "text", defaultValue: "Sample Popover" },
                body: {
                    label: "Body Text",
                    type: "text",
                    defaultValue: "This is a sample popover with customizable properties.",
                },
                position: {
                    label: "Position",
                    type: "select",
                    defaultValue: "top",
                    options: [
                        { label: "Top", value: "top" },
                        { label: "Bottom", value: "bottom" },
                        { label: "Left", value: "left" },
                        { label: "Right", value: "right" },
                    ],
                },
                size: {
                    label: "Size",
                    type: "select",
                    defaultValue: "md",
                    options: [
                        { label: "Small", value: "sm" },
                        { label: "Medium", value: "md" },
                    ],
                },
                badge: {
                    label: "Badge",
                    type: "select",
                    defaultValue: "new",
                    options: [
                        { label: "None", value: void 0 },
                        { label: "New", value: "new" },
                        { label: "Beta", value: "beta" },
                        { label: "Early Access", value: "early_access" },
                    ],
                },
                gradientColor: {
                    label: "Gradient Color",
                    type: "select",
                    defaultValue: void 0,
                    options: [
                        { label: "None", value: void 0 },
                        { label: "Purple", value: "purple" },
                        { label: "Blue", value: "blue" },
                        { label: "Nitro Pink", value: "nitro-pink" },
                    ],
                },
                caretAlign: {
                    label: "Caret Align",
                    type: "select",
                    defaultValue: "center",
                    options: [
                        { label: "Center", value: "center" },
                        { label: "Start", value: "start" },
                        { label: "End", value: "end" },
                    ],
                },
                alignmentStrategy: {
                    label: "Alignment Strategy",
                    type: "select",
                    defaultValue: "trigger-center",
                    options: [
                        { label: "Trigger Center (caret points at trigger)", value: "trigger-center" },
                        { label: "Edge (popover edge aligns with trigger)", value: "edge" },
                    ],
                },
                align: {
                    label: 'Align (only applies with "edge" strategy)',
                    type: "select",
                    defaultValue: void 0,
                    options: [
                        { label: "None", value: void 0 },
                        { label: "Top", value: "top" },
                        { label: "Center", value: "center" },
                        { label: "Bottom", value: "bottom" },
                        { label: "Left", value: "left" },
                        { label: "Right", value: "right" },
                    ],
                },
                showAsset: { label: "Show Asset", type: "boolean", defaultValue: !0 },
                showActions: { label: "Show Actions", type: "boolean", defaultValue: !0 },
                showTextLink: { label: "Show Text Link", type: "boolean", defaultValue: !1 },
            },
        },
        {
            name: "VideoPopover",
            id: "video-popover",
            docs: "https://design.discord.tools/components/web/popover",
            component: function (e) {
                let { showActions: l, previewUrl: a, assetUrl: t, ...i } = e,
                    [r, s] = o.useState(!1),
                    d = o.useRef(null);
                return (0, n.jsxs)("div", {
                    children: [
                        (0, n.jsx)(
                            tu.H,
                            {
                                ...i,
                                targetElementRef: d,
                                shouldShow: r,
                                onRequestClose: () => s(!1),
                                title: "Video Popover Demo",
                                body: "Click the video to view it in the media viewer!",
                                assetUrl: t,
                                previewUrl: ts()(a) ? void 0 : a,
                                badge: "new",
                                action: l ? { text: "Learn More", onClick: () => s(!1) } : void 0,
                            },
                            i.position,
                        ),
                        (0, n.jsx)(p.$, {
                            variant: "primary",
                            text: "Show Video Popover",
                            buttonRef: d,
                            onClick: () => s(!r),
                        }),
                    ],
                });
            },
            controls: {
                showActions: { label: "Show Actions", type: "boolean", defaultValue: !0 },
                assetUrl: {
                    label: "Asset URL",
                    type: "text",
                    defaultValue: "https://cdn.discordapp.com/assets/server-subscription-tier-template/upsell.mov",
                },
                previewUrl: { label: "Preview URL", type: "text", defaultValue: "" },
            },
        },
        {
            name: "MultiStepPopover",
            id: "multi-step-popover",
            docs: "https://design.discord.tools/components/web/popover",
            component: function (e) {
                let { showExpressive: l, ...a } = e,
                    [t, i] = o.useState(!1),
                    r = o.useRef(null),
                    s = [
                        {
                            title: "Welcome to the Feature!",
                            body: "This is the first step of our multi-step introduction.",
                            asset: (0, n.jsx)("img", { src: tx.A, alt: "Step 1" }),
                            badge: "new",
                            action: { text: "Next" },
                            gradientColor: "blue",
                        },
                        {
                            title: "Learn the Benefits",
                            body: "Here are the amazing benefits you can enjoy with this feature.",
                            asset: (0, n.jsx)("img", {
                                src: "https://cdn.discordapp.com/assets/content/cd20f95b793bd4bdd462960744dae563a5409fc0a918a6a006c0d61f89fb6119.svg",
                                alt: "Step 2",
                            }),
                            action: { text: "Continue" },
                            gradientColor: "purple",
                        },
                        {
                            title: "Get Started!",
                            body: "You're all set to begin using this awesome feature.",
                            asset: (0, n.jsx)("img", { src: tx.A, alt: "Step 3" }),
                            action: { text: "Get Started", variant: l ? "expressive" : void 0 },
                            gradientColor: "nitro-pink",
                            textLink: { text: "Learn More", link: "https://discord.com", external: !0 },
                        },
                    ];
                return (0, n.jsxs)("div", {
                    children: [
                        (0, n.jsx)(
                            tf,
                            {
                                ...a,
                                targetElementRef: r,
                                shouldShow: t,
                                onRequestClose: () => i(!1),
                                steps: s,
                                caretConfig: { align: "center" },
                                onStepChange: () => {},
                            },
                            a.position,
                        ),
                        (0, n.jsx)(p.$, {
                            variant: "primary",
                            text: "Show Multi-Step",
                            buttonRef: r,
                            onClick: () => i(!t),
                        }),
                    ],
                });
            },
            controls: {
                showExpressive: { label: "Show Expressive Button", type: "boolean", defaultValue: !1 },
                size: {
                    label: "Size",
                    type: "select",
                    defaultValue: "md",
                    options: [
                        { label: "Small", value: "sm" },
                        { label: "Medium", value: "md" },
                    ],
                },
            },
        },
    ],
};
var tg = a(911608);
let tj = {
        title: "ProgressBar",
        stories: [
            {
                name: "ProgressBar",
                id: "progress-bar",
                component: function (e) {
                    let { value: l, isIndeterminate: a, size: t, animate: o, valueLabel: i, ariaLabel: r } = e,
                        s = "" !== i ? i : void 0,
                        d = "" !== r ? r : "Progress";
                    return a
                        ? (0, n.jsx)(tg.z, { isIndeterminate: !0, size: t, animate: o, valueLabel: s, "aria-label": d })
                        : (0, n.jsx)(tg.z, { value: l, size: t, animate: o, valueLabel: s, "aria-label": d });
                },
                controls: {
                    value: { label: "Value", type: "slider", defaultValue: 50, minValue: 0, maxValue: 100 },
                    isIndeterminate: { label: "Indeterminate", type: "boolean", defaultValue: !1 },
                    size: {
                        label: "Size",
                        type: "select",
                        defaultValue: "lg",
                        options: [
                            { label: "xs (2px)", value: "xs" },
                            { label: "sm (4px)", value: "sm" },
                            { label: "md (6px)", value: "md" },
                            { label: "lg (8px)", value: "lg" },
                        ],
                    },
                    animate: { label: "Animate", type: "boolean", defaultValue: !0 },
                    valueLabel: { label: "Value label (overrides aria-valuetext)", type: "text", defaultValue: "" },
                    ariaLabel: { label: "Accessible name (aria-label)", type: "text", defaultValue: "Progress" },
                },
            },
        ],
    },
    tV = {
        title: "RadioGroup",
        stories: [
            {
                id: "radiogroup",
                name: "RadioGroup",
                component: function (e) {
                    let {
                            disabled: l,
                            optionCount: a,
                            label: t,
                            optionLabel: i,
                            description: r,
                            showIcons: s,
                            withMixedDisabledOptions: u,
                        } = e,
                        [b, m] = o.useState("option1"),
                        h = o.useMemo(
                            () =>
                                [
                                    {
                                        name: null != i ? `${i} 1` : "Option 1",
                                        value: "option1",
                                        desc: null == r || "" === r ? void 0 : r,
                                        leadingIcon: s ? lI.CircleInformationIcon : void 0,
                                        disabled: !u && void 0,
                                    },
                                    {
                                        name: null != i ? `${i} 2` : "Option 2",
                                        value: "option2",
                                        desc: null == r || "" === r ? void 0 : r,
                                        leadingIcon: s ? lI.CircleInformationIcon : void 0,
                                        disabled: !!u || void 0,
                                    },
                                    {
                                        name: null != i ? `${i} 3` : "Option 3",
                                        value: "option3",
                                        desc: null == r || "" === r ? void 0 : r,
                                        leadingIcon: s ? lI.CircleInformationIcon : void 0,
                                        disabled: !u && void 0,
                                    },
                                    {
                                        name: null != i ? `${i} 4` : "Option 4",
                                        value: "option4",
                                        desc: null == r || "" === r ? void 0 : r,
                                        leadingIcon: s ? lI.CircleInformationIcon : void 0,
                                        disabled: !!u || void 0,
                                    },
                                    {
                                        name: null != i ? `${i} 5` : "Option 5",
                                        value: "option5",
                                        desc: null == r || "" === r ? void 0 : r,
                                        leadingIcon: s ? lI.CircleInformationIcon : void 0,
                                        disabled: !u && void 0,
                                    },
                                ].slice(0, Math.max(1, Math.min(5, a))),
                            [a, i, r, s, u],
                        ),
                        y = o.useCallback((e) => {
                            m(e);
                        }, []),
                        f = o.useCallback(() => {
                            h.length > 0 && m(h[0].value);
                        }, [h]),
                        x = o.useCallback(() => {
                            h.length > 0 && m(h[h.length - 1].value);
                        }, [h]),
                        v = o.useCallback(() => {
                            m(void 0);
                        }, []);
                    return (0, n.jsxs)(c.B, {
                        direction: "vertical",
                        gap: "md",
                        children: [
                            (0, n.jsx)(lb.z, { value: b, label: t, onChange: y, options: h, disabled: l }),
                            (0, n.jsxs)(d.E, {
                                variant: "body-sm/normal",
                                children: ["Current selection: ", "string" == typeof b && "" !== b ? b : "None"],
                            }),
                            (0, n.jsxs)(c.B, {
                                direction: "horizontal",
                                gap: "sm",
                                children: [
                                    (0, n.jsx)(p.$, {
                                        variant: "secondary",
                                        size: "sm",
                                        text: "Select First",
                                        onClick: f,
                                        disabled: l || 0 === h.length,
                                    }),
                                    (0, n.jsx)(p.$, {
                                        variant: "secondary",
                                        size: "sm",
                                        text: "Select Last",
                                        onClick: x,
                                        disabled: l || 0 === h.length,
                                    }),
                                    (0, n.jsx)(p.$, {
                                        variant: "primary",
                                        size: "sm",
                                        text: "Clear",
                                        onClick: v,
                                        disabled: l,
                                    }),
                                ],
                            }),
                        ],
                    });
                },
                controls: {
                    label: { type: "text", label: "Label", defaultValue: "Mana Radio Group" },
                    disabled: { type: "boolean", label: "Disabled", defaultValue: !1 },
                    optionCount: {
                        type: "select",
                        label: "Number of Options",
                        options: [
                            { label: "1", value: 1 },
                            { label: "2", value: 2 },
                            { label: "3", value: 3 },
                            { label: "4", value: 4 },
                            { label: "5", value: 5 },
                        ],
                        defaultValue: 3,
                    },
                    optionLabel: { type: "text", label: "Option Label", defaultValue: "Option" },
                    description: { type: "text", label: "Description", defaultValue: "" },
                    showIcons: { type: "boolean", label: "Show Icons", defaultValue: !1 },
                    withMixedDisabledOptions: { type: "boolean", label: "Mixed Disabled Options", defaultValue: !1 },
                },
            },
        ],
    },
    tC = {
        title: "RangeCalendar",
        stories: [
            {
                id: "range-calendar",
                name: "RangeCalendar",
                component: function (e) {
                    let { disabled: l, readOnly: a, showMinMax: t } = e,
                        [i, r] = o.useState({
                            start: (0, lg.Ec)((0, lg.Xj)()),
                            end: (0, lg.Ec)((0, lg.Xj)()).add({ days: 7 }),
                        }),
                        s = o.useCallback((e) => {
                            r(e);
                        }, []),
                        u = o.useCallback(() => {
                            r(null);
                        }, []),
                        b = o.useCallback(() => {
                            let e = (0, lg.Ec)((0, lg.Xj)());
                            r({ start: e, end: e.add({ days: 7 }) });
                        }, []),
                        m = o.useCallback(() => {
                            r({ start: (0, lj._U)("2024-12-01"), end: (0, lj._U)("2024-12-31") });
                        }, []);
                    if (!lk("RangeCalendarStory"))
                        return (0, n.jsx)(lS.w, {
                            type: "critical",
                            message:
                                "This component is experimental and only available behind the 2025-10-mana-date-inputs experiment. Do not use this in production yet.",
                            role: "none",
                        });
                    function h(e) {
                        return null == e ? "None" : (0, lV.default)(e.toDate((0, lg.Xj)()), "MMMM d, yyyy");
                    }
                    return (0, n.jsxs)(c.B, {
                        direction: "vertical",
                        gap: "md",
                        children: [
                            (0, n.jsx)(l9, {
                                value: i,
                                onChange: s,
                                isDisabled: l,
                                isReadOnly: a,
                                minValue: t ? (0, lj._U)("2024-01-01") : void 0,
                                maxValue: t ? (0, lj._U)("2024-12-31") : void 0,
                                "aria-label": "Select a date range",
                            }),
                            (0, n.jsxs)(d.E, {
                                variant: "body-sm/normal",
                                children: [
                                    "Selected range: ",
                                    null != i ? `${h(i.start)} \u{2013} ${h(i.end)}` : "None",
                                ],
                            }),
                            (0, n.jsxs)(c.B, {
                                direction: "horizontal",
                                gap: "sm",
                                children: [
                                    (0, n.jsx)(p.$, {
                                        variant: "secondary",
                                        size: "sm",
                                        text: "Clear",
                                        onClick: u,
                                        disabled: l || a,
                                    }),
                                    (0, n.jsx)(p.$, {
                                        variant: "secondary",
                                        size: "sm",
                                        text: "This Week",
                                        onClick: b,
                                        disabled: l || a,
                                    }),
                                    (0, n.jsx)(p.$, {
                                        variant: "secondary",
                                        size: "sm",
                                        text: "December",
                                        onClick: m,
                                        disabled: l || a,
                                    }),
                                ],
                            }),
                        ],
                    });
                },
                controls: {
                    disabled: { type: "boolean", label: "Disabled", defaultValue: !1 },
                    readOnly: { type: "boolean", label: "Read Only", defaultValue: !1 },
                    showMinMax: { type: "boolean", label: "Show Min/Max (2024)", defaultValue: !1 },
                },
            },
        ],
    };
var tS = a(174888),
    tw = a(272318);
let tk = Object.entries(tS)
    .filter((e) => {
        let l = e[1];
        return "function" == typeof l && "riveSrc" in l;
    })
    .map((e) => {
        let [l, a] = e;
        return { name: l, Component: a };
    })
    .sort((e, l) => e.name.localeCompare(l.name));
var tM = a(941030),
    tI = a(715022),
    tE = a(873200),
    tT = a(379649);
let tA = [
        { label: "Aardvark", value: "aardvark", id: "aardvark", description: "This is an aardvark" },
        { label: "Cat", value: "cat", id: "cat", description: "This is a cat" },
        { label: "Dog", value: "dog", id: "dog" },
        { label: "Kangaroo", value: "kangaroo", id: "kangaroo", description: "This is a kangaroo" },
        { label: "Panda", value: "panda", id: "panda" },
        { label: "Snake", value: "snake", id: "snake", disabled: !0 },
    ],
    tD = [
        {
            label: "Aardvark",
            value: "aardvark",
            id: "aardvark",
            leading: a2.TextIcon,
            trailing: { type: "badge", badgeType: "new" },
            description: "This is an aardvark",
        },
        { label: "Cat", value: "cat", id: "cat", leading: a2.TextIcon, trailing: "20m", description: "This is a cat" },
        { label: "Dog", value: "dog", id: "dog", leading: a2.TextIcon },
        { label: "Kangaroo", value: "kangaroo", id: "kangaroo", leading: { type: "image", src: tT } },
        { label: "Panda", value: "panda", id: "panda", leading: { type: "avatar", src: tT } },
        { label: "Snake", value: "snake", id: "snake", leading: a2.TextIcon, disabled: !0 },
    ],
    tN = [
        {
            label: "Domesticated",
            options: [
                { label: "Cat", value: "cat", id: "cat", description: "This is a cat" },
                { label: "Dog", value: "dog", id: "dog" },
            ],
        },
        {
            label: "Wild",
            options: [
                { label: "Aardvark", value: "aardvark", id: "aardvark", description: "This is an aardvark" },
                { label: "Kangaroo", value: "kangaroo", id: "kangaroo", description: "This is a kangaroo" },
                { label: "Panda", value: "panda", id: "panda" },
                { label: "Snake", value: "snake", id: "snake", disabled: !0 },
            ],
        },
    ],
    tL = {
        title: "Select",
        stories: [
            {
                id: "select",
                name: "Select",
                component: function (e) {
                    let { selectionMode: l, withLeadingAndTrailing: a, withGroups: t, withLongLabels: i, ...r } = e,
                        [s, d] = o.useState(void 0),
                        [u, c] = o.useState([]),
                        p = tB(a, r.asyncOptions, t, i);
                    return "single" === l
                        ? (0, n.jsx)(an.l, { ...r, selectionMode: l, options: p, onSelectionChange: d, value: s })
                        : (0, n.jsx)(an.l, { ...r, selectionMode: l, options: p, onSelectionChange: c, value: u });
                },
                controls: {
                    selectionMode: {
                        label: "SelectionType",
                        type: "select",
                        options: [
                            { label: "Single", value: "single" },
                            { label: "Multiple", value: "multiple" },
                        ],
                        defaultValue: "single",
                    },
                    withLeadingAndTrailing: {
                        label: "Show leading and trailing content",
                        type: "boolean",
                        defaultValue: !1,
                    },
                    asyncOptions: { label: "Async loaded options", type: "boolean", defaultValue: !1 },
                    withGroups: { label: "Group options under headers", type: "boolean", defaultValue: !1 },
                    withLongLabels: { label: "Long option labels", type: "boolean", defaultValue: !1 },
                    required: { label: "Required", type: "boolean", defaultValue: !1 },
                    disabled: { type: "boolean", label: "Disabled", defaultValue: !1 },
                    readOnly: { type: "boolean", label: "Read Only", defaultValue: !1 },
                    clearable: { type: "boolean", label: "Clearable", defaultValue: !1 },
                    fullWidth: { type: "boolean", label: "Full width", defaultValue: !1 },
                    closeOnSelect: { type: "boolean", label: "Close on select", defaultValue: !1 },
                    shouldFocusWrap: { type: "boolean", label: "Should listbox focus wrap", defaultValue: !1 },
                    wrapTags: { type: "boolean", label: "Wrap tags", defaultValue: !1 },
                    maxOptionsVisible: { type: "number", label: "Max options visible", defaultValue: 5 },
                    label: { type: "text", label: "Label", defaultValue: "Sort by" },
                    helperText: { type: "text", label: "Helper text", defaultValue: void 0 },
                    hideLabel: { type: "boolean", label: "Hide Label", defaultValue: !1 },
                    placeholder: { type: "text", label: "Placeholder", defaultValue: void 0 },
                    description: { type: "text", label: "Description", defaultValue: "This is an example description" },
                    errorMessage: { type: "text", label: "Error Message", defaultValue: "" },
                    successMessage: { type: "text", label: "Success Message", defaultValue: "" },
                    layout: {
                        type: "select",
                        label: "Layout",
                        defaultValue: "vertical",
                        options: [
                            { label: "Vertical", value: "vertical" },
                            { label: "Horizontal", value: "horizontal" },
                            { label: "Horizontal (Responsive)", value: "horizontal-responsive" },
                        ],
                    },
                },
            },
            {
                id: "searchable-select",
                name: "SearchableSelect",
                component: function (e) {
                    let { selectionMode: l, withLeadingAndTrailing: a, asyncOptions: t, withGroups: i, ...r } = e,
                        [s, d] = o.useState(void 0),
                        [u, c] = o.useState([]),
                        p = tB(a, t, i);
                    return "single" === l
                        ? (0, n.jsx)(a3.Z, { ...r, selectionMode: l, onSelectionChange: d, value: s, options: p })
                        : (0, n.jsx)(a3.Z, { ...r, selectionMode: l, onSelectionChange: c, value: u, options: p });
                },
                controls: {
                    selectionMode: {
                        label: "Selection Mode",
                        type: "select",
                        options: [
                            { label: "Single", value: "single" },
                            { label: "Multiple", value: "multiple" },
                        ],
                        defaultValue: "single",
                    },
                    withLeadingAndTrailing: {
                        label: "Show leading and trailing content",
                        type: "boolean",
                        defaultValue: !1,
                    },
                    asyncOptions: { label: "Async loaded options", type: "boolean", defaultValue: !1 },
                    withGroups: { label: "Group options under headers", type: "boolean", defaultValue: !1 },
                    required: { label: "Required", type: "boolean", defaultValue: !1 },
                    disabled: { type: "boolean", label: "Disabled", defaultValue: !1 },
                    clearable: { type: "boolean", label: "Clearable", defaultValue: !1 },
                    closeOnSelect: { type: "boolean", label: "Close on select", defaultValue: !1 },
                    shouldFocusWrap: { type: "boolean", label: "Should listbox focus wrap", defaultValue: !1 },
                    wrapTags: { type: "boolean", label: "Wrap tags", defaultValue: !1 },
                    maxOptionsVisible: { type: "number", label: "Max options visible", defaultValue: 5 },
                    label: { type: "text", label: "Label", defaultValue: "Sort by" },
                    hideLabel: { type: "boolean", label: "Hide Label", defaultValue: !1 },
                    placeholder: { type: "text", label: "Placeholder", defaultValue: void 0 },
                    description: { type: "text", label: "Description", defaultValue: "This is an example description" },
                    helperText: {
                        type: "text",
                        label: "Helper Text",
                        defaultValue:
                            "This is an example of helper text, which can be used to provide additional information about the field.",
                    },
                    errorMessage: { type: "text", label: "Error Message", defaultValue: "" },
                    successMessage: { type: "text", label: "Success Message", defaultValue: "" },
                },
            },
            {
                id: "combobox",
                name: "ComboBox",
                component: function (e) {
                    let {
                            selectionMode: l,
                            label: a,
                            hideLabel: t,
                            description: i,
                            helperText: r,
                            errorMessage: s,
                            successMessage: d,
                            wrapTags: u,
                            withLeadingAndTrailing: c,
                            withGroups: p,
                            placeholder: b,
                            ...m
                        } = e,
                        { required: h, disabled: y } = m,
                        f = tB(c, m.asyncOptions, p),
                        [x, v] = o.useState(null);
                    return (0, n.jsxs)(tE.iS, {
                        selectionMode: l,
                        onSelectionChange: v,
                        options: f,
                        value: x,
                        ...m,
                        children: [
                            (0, n.jsx)(tE.a3, {
                                label: a,
                                hideLabel: t,
                                placeholder: b,
                                required: h,
                                disabled: y,
                                description: i,
                                helperText: r,
                                errorMessage: s,
                                successMessage: d,
                                wrapTags: u,
                            }),
                            (0, n.jsx)(tE.X2, {}),
                        ],
                    });
                },
                controls: {
                    selectionMode: {
                        label: "Selection Mode",
                        type: "select",
                        options: [
                            { label: "Single", value: "single" },
                            { label: "Multiple", value: "multiple" },
                        ],
                        defaultValue: "single",
                    },
                    withLeadingAndTrailing: {
                        label: "Show leading and trailing content",
                        type: "boolean",
                        defaultValue: !1,
                    },
                    asyncOptions: { label: "Async loaded options", type: "boolean", defaultValue: !1 },
                    withGroups: { label: "Group options under headers", type: "boolean", defaultValue: !1 },
                    required: { label: "Required", type: "boolean", defaultValue: !1 },
                    disabled: { type: "boolean", label: "Disabled", defaultValue: !1 },
                    clearable: { type: "boolean", label: "Clearable", defaultValue: !1 },
                    closeOnSelect: { type: "boolean", label: "Close on select", defaultValue: !1 },
                    shouldFocusWrap: { type: "boolean", label: "Should listbox focus wrap", defaultValue: !1 },
                    wrapTags: { type: "boolean", label: "Wrap tags", defaultValue: !1 },
                    label: { type: "text", label: "Label", defaultValue: "Sort by" },
                    hideLabel: { type: "boolean", label: "Hide Label", defaultValue: !1 },
                    placeholder: { type: "text", label: "Placeholder", defaultValue: void 0 },
                    description: { type: "text", label: "Description", defaultValue: "This is an example description" },
                    helperText: {
                        type: "text",
                        label: "Helper Text",
                        defaultValue:
                            "This is an example of helper text, which can be used to provide additional information about the field.",
                    },
                    errorMessage: { type: "text", label: "Error Message", defaultValue: "" },
                    successMessage: { type: "text", label: "Success Message", defaultValue: "" },
                },
            },
            {
                id: "listbox",
                name: "ListBox",
                component: function (e) {
                    let {
                            selectionMode: l,
                            required: a,
                            shouldFocusWrap: t,
                            withLeadingAndTrailing: i,
                            withGroups: r,
                        } = e,
                        [s, d] = o.useState(null),
                        { flatOptions: u, groups: c } = o.useMemo(() => (0, tI.yG)(tN), []);
                    return (0, n.jsx)(tM.q, {
                        selectionMode: l,
                        required: a,
                        shouldFocusWrap: t,
                        items: r ? u : i ? tD : tA,
                        groups: r ? c : void 0,
                        onSelectionChange: d,
                        selectedItems: s,
                    });
                },
                controls: {
                    selectionMode: {
                        label: "Selection Mode",
                        type: "select",
                        options: [
                            { label: "Single", value: "single" },
                            { label: "Multiple", value: "multiple" },
                        ],
                        defaultValue: "single",
                    },
                    withLeadingAndTrailing: {
                        label: "Show leading and trailing content",
                        type: "boolean",
                        defaultValue: !1,
                    },
                    withGroups: { label: "Group options under headers", type: "boolean", defaultValue: !1 },
                    required: { label: "Required", type: "boolean", defaultValue: !1 },
                    shouldFocusWrap: { label: "Should focus wrap", type: "boolean", defaultValue: !1 },
                },
            },
        ],
    };
function tR(e) {
    return {
        ...e,
        label: `${e.label} \u{2014} a very long option label for testing marquee scrolling speed and overflow in the Select playground`,
    };
}
function tB(e, l, a, t) {
    let n = o.useRef(null);
    return o.useMemo(() => {
        let o = t
                ? a
                    ? tN.map((e) => ({ ...e, options: e.options.map(tR) }))
                    : (e ? tD : tA).map(tR)
                : a
                  ? tN
                  : e
                    ? tD
                    : tA,
            i = `${a ?? !1}-${e ?? !1}-${t ?? !1}`;
        return l
            ? (e) => {
                  let l = n.current;
                  return new Promise(
                      l?.key === i
                          ? (e) => e(l.options)
                          : (e) => setTimeout(() => ((n.current = { key: i, options: o }), e(o)), 1e3),
                  );
              }
            : o;
    }, [e, l, a, t]);
}
var tP = a(893007);
let tz = [0.5, 0.75, 1, 1.25, 1.5, 2],
    tO = {
        title: "Slider",
        stories: [
            {
                id: "slider",
                name: "Slider",
                component: function (e) {
                    let { label: l, description: a, disabled: t, step: i, hideTooltip: r } = e,
                        [s, u] = o.useState(50),
                        [p, b] = o.useState(50);
                    return (0, n.jsxs)(c.B, {
                        gap: 8,
                        children: [
                            (0, n.jsx)(tP.A, {
                                label: l,
                                description: a,
                                disabled: t,
                                step: i,
                                hideTooltip: r,
                                value: s,
                                onChange: u,
                                onChangeEnd: b,
                                formatValue: (e) => `${e}%`,
                            }),
                            (0, n.jsxs)(d.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: ["Saved on release: ", p, "%"],
                            }),
                        ],
                    });
                },
                controls: {
                    label: { type: "text", label: "Label", defaultValue: "Overlay opacity" },
                    description: { type: "text", label: "Description", defaultValue: "" },
                    disabled: { type: "boolean", label: "Disabled", defaultValue: !1 },
                    step: { type: "number", label: "Step", defaultValue: 1, minValue: 1 },
                    hideTooltip: { type: "boolean", label: "Hide tooltip", defaultValue: !1 },
                },
            },
            {
                id: "slider-marks",
                name: "With marks",
                component: function (e) {
                    let { label: l, disabled: a, snapToMarks: t } = e,
                        [i, r] = o.useState(1);
                    return (0, n.jsx)(tP.A, {
                        label: l,
                        disabled: a,
                        marks: tz,
                        snapToMarks: t,
                        defaultMark: 1,
                        minValue: 0.5,
                        maxValue: 2,
                        step: 0.05,
                        value: i,
                        onChange: r,
                        formatValue: (e) => `${e}x`,
                    });
                },
                controls: {
                    label: { type: "text", label: "Label", defaultValue: "Playback speed" },
                    disabled: { type: "boolean", label: "Disabled", defaultValue: !1 },
                    snapToMarks: { type: "boolean", label: "Snap to marks", defaultValue: !0 },
                },
            },
        ],
    },
    t$ = {
        title: "Switch",
        stories: [
            {
                id: "switch",
                name: "Switch",
                component: function (e) {
                    let { disabled: l, hasIcon: a, label: t, description: i, required: r, errorMessage: s } = e,
                        [d, u] = o.useState(!1);
                    return (0, n.jsx)(lm.d, {
                        label: t,
                        description: i,
                        required: r,
                        errorMessage: s,
                        hasIcon: a,
                        onChange: u,
                        disabled: l,
                        checked: d,
                    });
                },
                controls: {
                    disabled: { type: "boolean", label: "Disabled", defaultValue: !1 },
                    label: { type: "text", label: "Label", defaultValue: "Always underline links" },
                    description: {
                        type: "text",
                        label: "Description",
                        defaultValue:
                            "Make links to websites, help articles, and other pages stand out more by underlining them.",
                    },
                    required: { type: "boolean", label: "Required", defaultValue: !1 },
                    errorMessage: { type: "text", label: "Error Message", defaultValue: "" },
                    hasIcon: { type: "boolean", label: "Has Icon", defaultValue: !1 },
                },
            },
        ],
    };
var tG = a(11779),
    tF = a(431527);
let tq = [
        { id: "strength", label: "Strength", icon: tG.TextWarningIcon },
        { id: "dexterity", label: "Dexterity" },
        { id: "wisdom", label: "Wisdom" },
        { id: "charisma", label: "Charisma" },
    ],
    tH = [
        { id: "safety", label: "Safety Center", href: "https://discord.com/safety" },
        { id: "support", label: "Support", href: "https://support.discord.com" },
    ],
    t_ = {
        title: "TagGroup",
        stories: [
            {
                name: "TagGroup",
                id: "tag-group",
                component: function (e) {
                    let { disabled: l, removeable: a, layout: t, size: i } = e,
                        r = (0, z.bG)([O.default], () => O.default.getCurrentUser()),
                        s = o.useMemo(
                            () => [
                                { id: "strength", label: "Strength", icon: tG.TextWarningIcon },
                                { id: "dexterity", label: "Dexterity", icon: { type: "role", color: "#ff44aa" } },
                                {
                                    id: "wisdom",
                                    label: "Wisdom",
                                    icon: { type: "avatar", src: r?.getAvatarURL(void 0, 16) ?? "" },
                                },
                                { id: "charisma", label: "Charisma" },
                            ],
                            [r],
                        ),
                        [d, u] = o.useState(s),
                        b = o.useCallback(
                            (e) => {
                                u(d.filter((l) => !e.has(l.id)));
                            },
                            [d],
                        ),
                        m = o.useCallback(() => {
                            u(s);
                        }, [s]),
                        h = (0, n.jsx)(tF.C, {
                            label: "Character attributes",
                            disabled: l,
                            layout: t,
                            size: i,
                            items: d,
                            onRemove: a ? b : void 0,
                        }),
                        y = a && (0, n.jsx)(p.$, { disabled: d.length === s.length, text: "Reset", onClick: m });
                    return "inline" === t
                        ? (0, n.jsxs)(c.B, {
                              gap: 24,
                              children: [(0, n.jsx)("div", { style: { display: "flex", gap: 4 }, children: h }), y],
                          })
                        : (0, n.jsxs)(c.B, { gap: 24, children: [h, y] });
                },
                controls: {
                    disabled: { label: "Disabled", type: "boolean", defaultValue: !1 },
                    removeable: { label: "Removeable", type: "boolean", defaultValue: !1 },
                    layout: {
                        label: "Layout",
                        type: "select",
                        defaultValue: "default",
                        options: [
                            { label: "Default", value: "default" },
                            { label: "Inline", value: "inline" },
                        ],
                    },
                    size: {
                        label: "Size",
                        type: "select",
                        defaultValue: void 0,
                        options: [
                            { label: "Automatic", value: void 0 },
                            { label: "Extra small", value: "xs" },
                            { label: "Small", value: "sm" },
                            { label: "Medium", value: "md" },
                        ],
                    },
                },
            },
            {
                name: "TagGroup links",
                id: "tag-group-links",
                component: function (e) {
                    let { disabled: l } = e;
                    return (0, n.jsx)(tF.C, { mode: "link", label: "Discord resources", disabled: l, items: tH });
                },
                controls: { disabled: { label: "Disabled", type: "boolean", defaultValue: !1 } },
            },
            {
                name: "TagGroup filter tags",
                id: "tag-group-filter",
                component: function (e) {
                    let { disabled: l, disallowEmptySelection: a, selectionMode: t, size: i } = e,
                        [r, s] = o.useState(() => new Set(["strength"])),
                        d = o.useMemo(() => new Set(["charisma"]), []),
                        u = o.useCallback((e) => {
                            "all" !== e && s(new Set(e));
                        }, []);
                    return (0, n.jsx)(c.B, {
                        gap: 24,
                        children: (0, n.jsx)(tF.C, {
                            variant: "filter",
                            label: "Character attributes",
                            disabled: l,
                            items: tq,
                            selectionMode: t,
                            selectedKeys: r,
                            onSelectionChange: u,
                            disabledKeys: d,
                            disallowEmptySelection: a,
                            size: i,
                        }),
                    });
                },
                controls: {
                    disabled: { label: "Disabled", type: "boolean", defaultValue: !1 },
                    disallowEmptySelection: { label: "Disallow Empty Selection", type: "boolean", defaultValue: !1 },
                    selectionMode: {
                        label: "Selection Mode",
                        type: "select",
                        defaultValue: "multiple",
                        options: [
                            { label: "None (static)", value: "none" },
                            { label: "Single", value: "single" },
                            { label: "Multiple", value: "multiple" },
                        ],
                    },
                    size: {
                        label: "Size",
                        type: "select",
                        defaultValue: "md",
                        options: [
                            { label: "Extra small", value: "xs" },
                            { label: "Small", value: "sm" },
                            { label: "Medium", value: "md" },
                        ],
                    },
                },
            },
        ],
    };
var tU = a(95362),
    tW = a(206471),
    tX = a(404544);
let tZ = {
    name: "Text",
    id: "text",
    component: d.E,
    controls: {
        variant: {
            label: "Variant",
            type: "select",
            defaultValue: "body-sm/normal",
            options: Object.values(tW.O).map((e) => ({ label: e, value: e })),
        },
        color: {
            label: "Color",
            type: "select",
            defaultValue: "text-strong",
            options: [
                { label: "Text Primary", value: "text-strong" },
                { label: "Text Secondary", value: "text-subtle" },
                { label: "Text Tertiary", value: "text-muted" },
                { label: "Text Muted", value: "text-muted" },
                { label: "Header Primary", value: "text-strong" },
                { label: "Header Secondary", value: "text-default" },
                { label: "Header Muted", value: "text-muted" },
                { label: "Feedback Positive", value: "text-feedback-positive" },
                { label: "Feedback Critical", value: "text-feedback-critical" },
                { label: "Feedback Warning", value: "text-feedback-warning" },
                { label: "Feedback Info", value: "text-feedback-info" },
            ],
        },
        children: { label: "Text", type: "text", defaultValue: "Hello, world!" },
    },
};
var tY = a(994484),
    tK = a(260509),
    tQ = a(711014),
    tJ = a(690521);
let t0 = ["Wumpus", "Discord Staff", "Design Systems Team"],
    t1 = { label: "Text", type: "text", defaultValue: "This is a toast message" };
var t2 = a(992241),
    t4 = a(381275);
let t3 = Object.assign(
    function (e) {
        let { children: l, "aria-label": a, "aria-labelledby": t } = e;
        return (0, n.jsx)(t2.M, {
            "data-mana-component": "toolbar",
            "aria-label": a,
            "aria-labelledby": t,
            className: t4.KE,
            children: l,
        });
    },
    {
        Group: function (e) {
            let { children: l, "aria-label": a, "aria-labelledby": t } = e;
            return (0, n.jsx)("div", {
                role: "group",
                "data-mana-component": "toolbar-group",
                "aria-label": a,
                "aria-labelledby": t,
                className: t4.Os,
                children: l,
            });
        },
        Separator: function () {
            return (0, n.jsx)("div", {
                role: "separator",
                "aria-orientation": "vertical",
                "data-mana-component": "toolbar-separator",
                className: t4.me,
            });
        },
    },
);
var t5 = a(866665),
    t8 = a(683063),
    t6 = a(557464);
let t7 = {
    title: "Tooltip",
    stories: [
        {
            name: "Tooltip",
            id: "tooltip",
            docs: "https://design.discord.tools/components/web/tooltip",
            component: function (e) {
                let {
                        text: l,
                        position: a,
                        align: t,
                        caretAlign: i,
                        customOffset: r,
                        delay: s,
                        spacing: d,
                        ariaHidden: u,
                        ...c
                    } = e,
                    b = o.useMemo(() => {
                        if ("center" !== i && null != i)
                            return "custom" === i ? { align: i, customOffset: r } : { align: i };
                    }, [i, r]);
                return (0, n.jsx)(t5.m, {
                    text: l,
                    position: a,
                    align: t,
                    delay: s,
                    spacing: d,
                    caretConfig: b,
                    ariaHidden: u,
                    ...c,
                    children: (0, n.jsx)(p.$, { variant: "primary", text: "Hover me" }),
                });
            },
            controls: {
                text: { label: "Text", type: "text", defaultValue: "Here's a tooltip!" },
                position: {
                    label: "Position",
                    type: "select",
                    defaultValue: "top",
                    options: [
                        { label: "Top", value: "top" },
                        { label: "Bottom", value: "bottom" },
                        { label: "Left", value: "left" },
                        { label: "Right", value: "right" },
                    ],
                },
                align: {
                    label: "Align",
                    type: "select",
                    defaultValue: "center",
                    options: [
                        { label: "Top", value: "top" },
                        { label: "Center", value: "center" },
                        { label: "Bottom", value: "bottom" },
                        { label: "Left", value: "left" },
                        { label: "Right", value: "right" },
                    ],
                },
                caretAlign: {
                    label: "Caret Align",
                    type: "select",
                    defaultValue: "center",
                    options: [
                        { label: "Start", value: "start" },
                        { label: "Center", value: "center" },
                        { label: "End", value: "end" },
                        { label: "Custom", value: "custom" },
                    ],
                },
                customOffset: { label: "Custom Offset", type: "number", defaultValue: 0 },
                delay: { label: "Delay (ms)", type: "number", defaultValue: 0 },
                spacing: { label: "Spacing (px)", type: "number", defaultValue: 11 },
                keyboardShortcut: { label: "Keyboard Shortcut", type: "text", defaultValue: "mod+k" },
                ariaHidden: { label: "Aria Hidden", type: "boolean", defaultValue: !1 },
            },
        },
        {
            name: "RichTooltip",
            id: "rich-tooltip",
            docs: "https://design.discord.tools/components/web/tooltip",
            component: function (e) {
                let {
                        title: l,
                        body: a,
                        showAsset: t,
                        assetSize: i,
                        padding: r,
                        position: s,
                        align: d,
                        caretAlign: u,
                        customOffset: c,
                        delay: b,
                        spacing: m,
                        forceOpen: h,
                        ...y
                    } = e,
                    f = o.useMemo(() => {
                        if ("center" !== u && null != u)
                            return "custom" === u ? { align: u, customOffset: c } : { align: u };
                    }, [u, c]),
                    x = o.useMemo(() => (t ? { type: "image", src: t6.A, aspectRatio: "1/1" } : void 0), [t]);
                return (0, n.jsx)(t8.u, {
                    title: l,
                    body: a,
                    position: s,
                    align: d,
                    padding: r,
                    delay: b,
                    spacing: m,
                    caretConfig: f,
                    asset: x,
                    assetSize: i,
                    forceOpen: h,
                    ...y,
                    children: (0, n.jsx)(p.$, { variant: "primary", text: "Hover me (rich)" }),
                });
            },
            controls: {
                title: { label: "Title", type: "text", defaultValue: "Title goes here" },
                body: { label: "Body", type: "text", defaultValue: "Body copy goes in this section." },
                assetSize: {
                    label: "Asset Size",
                    type: "select",
                    defaultValue: 16,
                    options: [
                        { label: "16px", value: 16 },
                        { label: "20px", value: 20 },
                        { label: "24px", value: 24 },
                        { label: "32px", value: 32 },
                        { label: "48px", value: 48 },
                        { label: "80px", value: 80 },
                    ],
                },
                padding: {
                    label: "Padding",
                    type: "select",
                    defaultValue: "default",
                    options: [
                        { label: "Default", value: "default" },
                        { label: "Large", value: "lg" },
                    ],
                },
                position: {
                    label: "Position",
                    type: "select",
                    defaultValue: "top",
                    options: [
                        { label: "Top", value: "top" },
                        { label: "Bottom", value: "bottom" },
                        { label: "Left", value: "left" },
                        { label: "Right", value: "right" },
                    ],
                },
                align: {
                    label: "Align",
                    type: "select",
                    defaultValue: "center",
                    options: [
                        { label: "Top", value: "top" },
                        { label: "Center", value: "center" },
                        { label: "Bottom", value: "bottom" },
                        { label: "Left", value: "left" },
                        { label: "Right", value: "right" },
                    ],
                },
                caretAlign: {
                    label: "Caret Align",
                    type: "select",
                    defaultValue: "center",
                    options: [
                        { label: "Start", value: "start" },
                        { label: "Center", value: "center" },
                        { label: "End", value: "end" },
                        { label: "Custom", value: "custom" },
                    ],
                },
                customOffset: { label: "Custom Offset", type: "number", defaultValue: 0 },
                delay: { label: "Delay (ms)", type: "number", defaultValue: 0 },
                spacing: { label: "Spacing (px)", type: "number", defaultValue: 11 },
                forceOpen: { label: "Force Open", type: "boolean", defaultValue: !1 },
                showAsset: { label: "Show Asset", type: "boolean", defaultValue: !0 },
            },
        },
    ],
};
var t9 = a(508382),
    ne = a(393743);
let nl = {
    title: "FloatingLayer",
    stories: [
        {
            name: "FloatingLayer",
            id: "popover-layer",
            component: function (e) {
                let {
                        placement: l,
                        spacing: a,
                        autoFlip: t,
                        autoShift: i,
                        strategy: r,
                        portal: s,
                        blockPointerEvents: u,
                    } = e,
                    [c, b] = o.useState(!1);
                return (0, n.jsx)(t9.Ow, {
                    open: c,
                    onOpenChange: b,
                    placement: l,
                    spacing: a,
                    autoFlip: t,
                    autoShift: i,
                    strategy: r,
                    portal: s,
                    blockPointerEvents: u,
                    renderLayer: () =>
                        (0, n.jsx)("div", {
                            className: ne.q,
                            children: (0, n.jsx)(d.E, { variant: "body-sm/medium", children: "FloatingLayer Content" }),
                        }),
                    children: (e) => {
                        let { ref: l, props: a } = e;
                        return (0, n.jsx)(p.$, {
                            variant: "primary",
                            text: "Target Element",
                            onClick: () => b(!c),
                            ...a,
                            buttonRef: l,
                        });
                    },
                });
            },
            controls: {
                placement: {
                    label: "Placement",
                    type: "select",
                    defaultValue: "bottom",
                    options: [
                        { label: "Top", value: "top" },
                        { label: "Top Start", value: "top-start" },
                        { label: "Top End", value: "top-end" },
                        { label: "Bottom", value: "bottom" },
                        { label: "Bottom Start", value: "bottom-start" },
                        { label: "Bottom End", value: "bottom-end" },
                        { label: "Left", value: "left" },
                        { label: "Left Start", value: "left-start" },
                        { label: "Left End", value: "left-end" },
                        { label: "Right", value: "right" },
                        { label: "Right Start", value: "right-start" },
                        { label: "Right End", value: "right-end" },
                    ],
                },
                spacing: { label: "Spacing (px)", type: "number", defaultValue: 8 },
                autoFlip: { label: "Auto Flip", type: "boolean", defaultValue: !0 },
                autoShift: { label: "Auto Shift", type: "boolean", defaultValue: !0 },
                strategy: {
                    label: "Strategy",
                    type: "select",
                    defaultValue: "fixed",
                    options: [
                        { label: "Fixed", value: "fixed" },
                        { label: "Absolute", value: "absolute" },
                    ],
                },
                portal: { label: "Portal", type: "boolean", defaultValue: !0 },
                blockPointerEvents: { label: "Block Pointer Events", type: "boolean", defaultValue: !1 },
            },
        },
    ],
};
var na = a(534798),
    nt = a(717421),
    nn = a(721613);
(a(393431), a(532706), a(42231), a(232424), a(949626), a(767709), a(65162));
let no = 0.001475,
    ni = 1 + 1e-9;
!1;
function nr(e, l) {
    if (!Number.isFinite(l) || l <= 0)
        throw Error(`Spring ${e} must be a finite positive number; received ${String(l)}`);
}
function ns(e, l) {
    if (!Number.isFinite(l)) throw Error(`Spring ${e} must be finite; received ${String(l)}`);
}
function nd(e) {
    let l,
        a,
        t,
        n,
        o,
        { mass: i, stiffness: r, damping: s, initialVelocity: d = 0 } = e;
    (nr("mass", i), nr("stiffness", r), nr("damping", s), ns("initialVelocity", d));
    let u = r / i,
        c = s / (2 * i);
    (nr("derived angular frequency", u), nr("derived decay", c));
    let p = u - c ** 2;
    if ((ns("derived damping discriminant", p), p > 0)) {
        let e = Math.sqrt(p);
        ((t = c),
            (n = 1 / e),
            (l = (l) => Math.exp(-c * l) * Math.cos(e * l)),
            (a = (l) => {
                var a;
                return Math.exp(-c * l) * l * (0 == (a = e * l) ? 1 : Math.sin(a) / a);
            }),
            (o = (l, a) => Math.hypot(l, a / e)));
    } else {
        let e = Math.sqrt(-p);
        ((t = u / (c + e)),
            (n = e > 0 ? 1 / (2 * e) : 1 / 0),
            (l = (l) => (Math.exp(-t * l) * (1 + Math.exp(-2 * e * l))) / 2),
            (a = (l) => {
                var a;
                return Math.exp(-t * l) * l * (0 == (a = 2 * e * l) ? 1 : -Math.expm1(-a) / a);
            }),
            (o = () => 1 / 0));
    }
    function b(e, l) {
        let a = Math.abs(e),
            i = Math.abs(l),
            r = o(e, l),
            s = (e) => Math.exp(-t * e) * (a + i * Math.min(e, n)),
            d = Number.isFinite(r) ? (e) => Math.min(s(e), Math.exp(-t * e) * r) : s,
            u = 0 === i ? 0 : Math.max(0, 1 / t - a / i),
            c = Math.min(s(Math.min(u, n, 10)), r);
        return (ns("derived bound maximum", c), { evaluate: d, peakTime: u, maximum: c });
    }
    nr("derived slow decay rate", t);
    let m = c - d,
        h = u - c * d,
        y = u - 2 * c * d,
        f = -(c * u - 2 * c ** 2 * d + u * d),
        x = b(1, m),
        v = b(d, h),
        g = b(y, f);
    return (
        ns("derived acceleration bound", g.maximum),
        {
            position: (e) => 1 - (l(e) + m * a(e)),
            velocity: (e) => d * l(e) + h * a(e),
            acceleration: (e) => y * l(e) + f * a(e),
            positionErrorBound: x,
            velocityBound: v,
            boundPeakTime: Math.max(x.peakTime, v.peakTime),
            maxAbsoluteAcceleration: g.maximum,
        }
    );
}
function nu(e) {
    let l = nd(e),
        a = (function (e) {
            let l = (l) => 5e-4 >= e.positionErrorBound.evaluate(l) && 0.01 >= e.velocityBound.evaluate(l);
            if (!l(10)) throw Error("Spring does not settle within the 10000ms duration cap");
            let a = Math.min(e.boundPeakTime, 10),
                t = 10;
            for (let e = 0; e < 64; e += 1) {
                let e = (a + t) / 2;
                l(e) ? (t = e) : (a = e);
            }
            return Math.min(1e4, Math.max(1, Math.ceil(1e3 * t)));
        })(l),
        t = a / 1e3,
        {
            sampleCount: n,
            positionDecimals: o,
            sampleResidual: i,
        } = (function (e, l) {
            for (let a = 3; a <= 6; a += 1) {
                let t = 10 ** a,
                    n = (l * (e / t) ** 2) / 8;
                if (n <= 2e-5) return { sampleCount: t, positionDecimals: a - 2, sampleResidual: n };
            }
            throw Error(
                "Spring curvature needs a finer grid than 10^6 samples to stay within the 0.00002 sampling residual budget",
            );
        })(t, l.maxAbsoluteAcceleration),
        r = (function (e, l, a) {
            let t = new Float64Array(l + 1);
            for (let n = 0; n <= l; n += 1) {
                let o = (n / l) * a,
                    i = e.position(o);
                if (!Number.isFinite(i)) throw Error(`Spring position is not finite at ${o}s; received ${String(i)}`);
                let r = Math.abs(i - 1),
                    s = e.positionErrorBound.evaluate(o) * ni + Number.EPSILON;
                if (r > s) throw Error(`Spring displacement ${r} at ${o}s exceeds its analytic bound ${s}`);
                let d = Math.abs(e.acceleration(o)),
                    u = e.maxAbsoluteAcceleration * ni + Number.EPSILON;
                if (d > u) throw Error(`Spring acceleration ${d} at ${o}s exceeds its analytic bound ${u}`);
                t[n] = i;
            }
            if (0 !== t[0]) throw Error(`Spring must start at exactly 0; received ${String(t[0])}`);
            let n = Math.abs(t[l] - 1);
            if (n > 5e-4) throw Error(`Spring ends ${n} away from 1, over the 0.0005 endpoint snapping budget`);
            return t;
        })(l, n, t),
        s = (function (e, l) {
            let a = (function (e, l) {
                    let a = e.length - 1,
                        t = new Uint8Array(e.length);
                    ((t[0] = 1), (t[a] = 1));
                    for (let n = 1; n < a; n += 1) {
                        let a = e[n - 1],
                            o = e[n],
                            i = e[n + 1],
                            r = o > a && o >= i,
                            s = o < a && o <= i;
                        (r || s) && Math.abs(o - 1) > l && (t[n] = 1);
                    }
                    return t;
                })(e, l),
                t = [];
            for (let e = 0; e < a.length; e += 1) 1 === a[e] && t.push(e);
            for (let n = 0; n + 1 < t.length; n += 1)
                !(function (e, l, a, t, n) {
                    let o = [[a, t]];
                    for (; o.length > 0;) {
                        let a = o.pop();
                        if (null == a) break;
                        let [t, i] = a;
                        if (i - t < 2) continue;
                        let r = e[t],
                            s = (e[i] - r) / (i - t),
                            d = -1,
                            u = n;
                        for (let l = t + 1; l < i; l += 1) {
                            let a = Math.abs(e[l] - (r + s * (l - t)));
                            a > u && ((u = a), (d = l));
                        }
                        -1 !== d && ((l[d] = 1), o.push([t, d], [d, i]));
                    }
                })(e, a, t[n], t[n + 1], l);
            let n = [];
            for (let e = 0; e < a.length; e += 1) 1 === a[e] && n.push(e);
            return n;
        })(r, no),
        d = no + i + Math.abs(r[n] - 1) + 5e-6;
    if (d > 0.002) throw Error(`Spring approximation error bound ${d} exceeds the 0.002 budget`);
    if (s.length < 2 || 0 !== s[0] || s[s.length - 1] !== n)
        throw Error("Spring simplification dropped an endpoint stop");
    if (s.length > 1e3) throw Error(`Spring requires ${String(s.length)} CSS linear() stops; cap is 1000`);
    let u = s.map((e, l) =>
            0 === l
                ? 0
                : l === s.length - 1
                  ? 1
                  : (function (e) {
                        if (!Number.isFinite(e)) throw Error("Spring produced a non-finite CSS linear() stop");
                        let l = Number(e.toFixed(5));
                        return Object.is(l, -0) ? 0 : l;
                    })(r[e]),
        ),
        c = s.map((e, l) =>
            0 === l ? "0" : l === s.length - 1 ? "1" : `${String(u[l])} ${String(Number((e / 10 ** o).toFixed(o)))}%`,
        );
    return {
        easing: `linear(${c.join(", ")})`,
        durationMilliseconds: a,
        stops: s.map((e, l) => ({ value: u[l], position: e / n })),
        stopCount: s.length,
        maxError: (function (e, l, a) {
            let t = 0;
            for (let n = 0; n + 1 < l.length; n += 1) {
                let o = l[n],
                    i = l[n + 1],
                    r = (a[n + 1] - a[n]) / (i - o);
                for (let l = o; l <= i; l += 1) {
                    let i = a[n] + r * (l - o);
                    t = Math.max(t, Math.abs(e[l] - i));
                }
            }
            return t;
        })(r, s, u),
    };
}
var nc = a(995669);
let np = "_SPRING",
    nb = ["smooth", "soft", "snappy", "springy"],
    nm = ["faster", "fast", "moderate", "slow", "slower"],
    nh = Object.entries(nn)
        .filter((e) => {
            let [l] = e;
            return l.endsWith(np);
        })
        .map((e) => {
            let [l, a] = e;
            return { name: l.slice(0, -np.length).toLowerCase().replace(/_/g, "-"), constantName: l, config: a };
        })
        .sort((e, l) => {
            let [a, t] = ny(e.name),
                [n, o] = ny(l.name);
            return a === n ? t - o : a - n;
        });
function ny(e) {
    let [l, a] = e.split("-"),
        t = nb.indexOf(l),
        n = nm.indexOf(a);
    return -1 === t || -1 === n ? [-1, 0] : [t, n];
}
let nf = [{ transform: "translateX(0%)" }, { transform: "translateX(100%)" }];
function nx(e) {
    return {
        mass: e.mass,
        stiffness: e.stiffness,
        damping: e.damping,
        ...(null == e.velocity ? {} : { initialVelocity: e.velocity }),
    };
}
function nv(e, l) {
    null != e && (e.style.transform = `translateX(${100 * l}%)`);
}
function ng(e) {
    return `${Number((100 * e).toFixed(3))}%`;
}
function nj(e, l, a) {
    return e
        .map((e, t) => {
            let { timeMilliseconds: n, value: o } = e;
            return `${0 === t ? "M" : "L"}${l(n)},${a(o)}`;
        })
        .join(" ");
}
function nV(e) {
    let { name: l, exact: a, linear: t, trace: o, durationMilliseconds: i, endMilliseconds: s } = e,
        d = [...a, ...(t ?? []), ...(o ?? [])].map((e) => {
            let { value: l } = e;
            return l;
        }),
        u = Math.min(0, ...d),
        c = Math.max(1, ...d);
    function p(e) {
        return 8 + (e / s) * 304;
    }
    function b(e) {
        return 152 - ((e - u) / (c - u)) * 144;
    }
    return (0, n.jsxs)("svg", {
        className: nc.QI,
        viewBox: "0 0 320 160",
        role: "img",
        "aria-label": `Progress over time for the ${l} spring, from 0 to ${s} milliseconds`,
        children: [
            (0, n.jsx)("path", { className: nc.RH, d: `M${p(0)},${b(0)} H${p(s)}` }),
            (0, n.jsx)("path", { className: nc.RH, d: `M${p(0)},${b(1)} H${p(s)}` }),
            (0, n.jsx)("path", { className: nc.RH, d: `M${p(i)},${b(u)} V${b(c)}` }),
            (0, n.jsx)("path", { className: r()(nc.e8, nc.e0), d: nj(a, p, b) }),
            null != t && (0, n.jsx)("path", { className: r()(nc.e8, nc.sn), d: nj(t, p, b) }),
            null != o && o.length > 1 && (0, n.jsx)("path", { className: r()(nc.e8, nc.JS), d: nj(o, p, b) }),
        ],
    });
}
function nC(e) {
    let { swatchClassName: l, label: a } = e;
    return (0, n.jsx)("li", {
        children: (0, n.jsxs)(c.B, {
            direction: "horizontal",
            gap: 8,
            align: "center",
            children: [
                (0, n.jsx)("span", { className: r()(nc.nf, l), "aria-hidden": !0 }),
                (0, n.jsx)(d.E, { variant: "body-xs/normal", children: a }),
            ],
        }),
    });
}
function nS(e) {
    let { label: l, value: a } = e;
    return (0, n.jsxs)(c.B, {
        gap: 4,
        fullWidth: !1,
        children: [
            (0, n.jsx)(d.E, { variant: "body-xs/normal", color: "text-subtle", children: l }),
            (0, n.jsx)(d.E, { variant: "body-sm/semibold", children: a }),
        ],
    });
}
function nw(e) {
    let { labelId: l, label: a, children: t } = e;
    return (0, n.jsxs)(c.B, {
        gap: 4,
        children: [
            (0, n.jsx)(d.E, { id: l, variant: "body-xs/normal", color: "text-subtle", children: a }),
            (0, n.jsxs)("div", {
                className: nc.hz,
                children: [(0, n.jsx)("div", { className: nc.u4 }), (0, n.jsx)("div", { className: nc.aC }), t],
            }),
        ],
    });
}
function nk(e) {
    let { token: l, runId: a, range: t } = e,
        { name: i, constantName: r, config: s } = l,
        p = o.useContext(u.C).reducedMotion.enabled,
        b = o.useMemo(() => nx(s), [s]),
        m = o.useMemo(() => nu(b), [b]),
        h = o.useMemo(() => nd(b).position, [b]),
        y = o.useMemo(() => {
            let e, l, a, t;
            return (
                (l = (e = getComputedStyle(document.documentElement)).getPropertyValue(`--motion-spring-${i}`).trim()),
                (t = Number.parseFloat((a = e.getPropertyValue(`--motion-spring-${i}-duration`).trim()))),
                "" !== l && a.endsWith("ms") && Number.isFinite(t) ? { easing: l, durationMilliseconds: t } : null
            );
        }, [i]),
        f = y?.durationMilliseconds ?? m.durationMilliseconds,
        x = o.useId(),
        v = o.useId(),
        g = o.useId(),
        j = o.useRef(null),
        V = o.useRef(null),
        C = o.useRef(null),
        S = o.useRef(null),
        w = o.useRef([]),
        [k, M] = o.useState(null),
        [I, E] = o.useState(p);
    I !== p && (E(p), M(null));
    let T = o.useRef(p),
        A = o.useRef(null),
        D = o.useCallback(() => {
            (S.current?.cancel(),
                (S.current = null),
                null != V.current && cancelAnimationFrame(V.current),
                (V.current = null));
        }, []),
        N = o.useCallback(() => {
            (D(),
                null != C.current &&
                    null != y &&
                    (S.current = C.current.animate(nf, { duration: 0, fill: "forwards" })),
                nv(j.current, 1));
        }, [D, y]),
        L = o.useCallback(
            (e) => {
                let l;
                if ((D(), null != C.current && null != y)) {
                    let l = C.current.animate(nf, {
                        duration: y.durationMilliseconds,
                        easing: y.easing,
                        fill: "forwards",
                    });
                    ((l.startTime = e), (S.current = l));
                }
                !(function l(a) {
                    let t = a - e;
                    if (t >= f) {
                        (nv(j.current, 1), (V.current = null));
                        return;
                    }
                    (nv(j.current, h(Math.max(0, t) / 1e3)), (V.current = requestAnimationFrame(l)));
                })(
                    "number" == typeof (l = void 0 === document.timeline ? null : document.timeline.currentTime)
                        ? l
                        : na.Globals.now(),
                );
            },
            [D, y, f, h],
        );
    (o.useLayoutEffect(() => {
        A.current?.stop();
    }, [a]),
        o.useLayoutEffect(() => (T.current ? N() : nv(j.current, 0), D), [a, N, D]));
    let [{ progress: R }] = (0, nt.z)(
        {
            from: { progress: 0 },
            to: { progress: 1 },
            reset: !0,
            config: s,
            onStart: {
                progress: (e) => {
                    if (T.current) return;
                    let [l] = e.animation.values;
                    (L(na.Globals.now() - (l?.elapsedTime ?? 0)),
                        (w.current = [{ timeMilliseconds: 0, value: 0 }]),
                        M(w.current));
                },
            },
            onChange: {
                progress: (e, l) => {
                    if (T.current) return;
                    let [a] = l.animation.values;
                    ((w.current = [...w.current, { timeMilliseconds: a?.elapsedTime ?? 0, value: e }]), M(w.current));
                },
            },
        },
        "respect-motion-settings",
        [a],
    );
    (o.useEffect(() => {
        T.current !== p && ((T.current = p), p && (N(), R.finish()), (w.current = []));
    }, [p, R, N]),
        o.useLayoutEffect(() => {
            A.current = R;
        }, [R]));
    let B = p ? null : k,
        P = Math.max(f, B?.[B.length - 1]?.timeMilliseconds ?? 0),
        z = o.useMemo(() => Array.from({ length: 241 }, (e, l) => (l / 240) * P), [P]),
        O = o.useMemo(() => z.map((e) => ({ timeMilliseconds: e, value: h(e / 1e3) })), [z, h]),
        $ = o.useMemo(
            () =>
                null == y
                    ? null
                    : (function (e, l) {
                          let { easing: a, durationMilliseconds: t } = e,
                              n = new KeyframeEffect(null, null, { duration: t, easing: a, fill: "both" }),
                              o = new Animation(n, document.timeline);
                          try {
                              return l.map(
                                  (e) => (
                                      (o.currentTime = e),
                                      { timeMilliseconds: e, value: n.getComputedTiming().progress ?? 1 }
                                  ),
                              );
                          } finally {
                              o.cancel();
                          }
                      })(y, z),
            [y, z],
        ),
        G =
            null == B
                ? null
                : Math.max(
                      ...B.map((e) => {
                          let { timeMilliseconds: l, value: a } = e;
                          return Math.abs(a - h(l / 1e3));
                      }),
                  );
    return (0, n.jsxs)(c.B, {
        className: nc.Sh,
        gap: 12,
        children: [
            (0, n.jsxs)(c.B, {
                gap: 4,
                children: [
                    (0, n.jsx)(Y.D, { variant: "heading-md/semibold", children: i }),
                    (0, n.jsx)(d.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        children: `${r}: mass ${s.mass}, stiffness ${s.stiffness}, damping ${s.damping}`,
                    }),
                ],
            }),
            (0, n.jsxs)(c.B, {
                direction: "horizontal",
                gap: 24,
                wrap: !0,
                children: [
                    (0, n.jsx)(nS, { label: "Stops", value: String(m.stopCount) }),
                    (0, n.jsx)(nS, { label: "Duration", value: `${f}ms` }),
                    (0, n.jsx)(nS, { label: "linear() max error", value: ng(m.maxError) }),
                    (0, n.jsx)(nS, { label: "react-spring max gap", value: null == G ? "Not recorded" : ng(G) }),
                ],
            }),
            null == y &&
                (0, n.jsx)(d.E, {
                    variant: "body-sm/normal",
                    color: "text-feedback-critical",
                    children: `The stylesheet has no --motion-spring-${i} value, so the linear() curve and CSS box are missing.`,
                }),
            (0, n.jsxs)(c.B, {
                direction: "horizontal",
                gap: 24,
                wrap: !0,
                children: [
                    (0, n.jsxs)(c.B, {
                        className: nc.g$,
                        gap: 8,
                        children: [
                            (0, n.jsx)(nV, {
                                name: i,
                                exact: O,
                                linear: $,
                                trace: B,
                                durationMilliseconds: f,
                                endMilliseconds: P,
                            }),
                            (0, n.jsxs)(c.B, {
                                as: "ul",
                                className: nc.o1,
                                gap: 4,
                                children: [
                                    (0, n.jsx)(nC, { swatchClassName: nc._M, label: "Exact spring" }),
                                    (0, n.jsx)(nC, {
                                        swatchClassName: nc.YF,
                                        label: "CSS linear(), as the browser evaluates it",
                                    }),
                                    (0, n.jsx)(nC, {
                                        swatchClassName: nc.f7,
                                        label: "react-spring trace, drawn as it runs",
                                    }),
                                ],
                            }),
                        ],
                    }),
                    (0, n.jsxs)(c.B, {
                        className: nc.qY,
                        gap: 12,
                        style: {
                            "--custom-spring-motion-overshoot": String(t.overshoot),
                            "--custom-spring-motion-undershoot": String(t.undershoot),
                        },
                        children: [
                            (0, n.jsx)(nw, {
                                labelId: x,
                                label: "Exact spring",
                                children: (0, n.jsx)("div", {
                                    ref: j,
                                    className: nc.aw,
                                    role: "img",
                                    "aria-labelledby": x,
                                    children: (0, n.jsx)("div", { className: nc.aP }),
                                }),
                            }),
                            (0, n.jsx)(nw, {
                                labelId: v,
                                label: "CSS linear()",
                                children: (0, n.jsx)("div", {
                                    ref: C,
                                    className: nc.aw,
                                    role: "img",
                                    "aria-labelledby": v,
                                    children: (0, n.jsx)("div", { className: nc.aP }),
                                }),
                            }),
                            (0, n.jsx)(nw, {
                                labelId: g,
                                label: "react-spring (approximate)",
                                children: (0, n.jsx)(na.animated.div, {
                                    className: nc.aw,
                                    role: "img",
                                    "aria-labelledby": g,
                                    style: { transform: R.to((e) => `translateX(${100 * e}%)`) },
                                    children: (0, n.jsx)("div", { className: nc.aP }),
                                }),
                            }),
                            (0, n.jsx)(d.E, {
                                variant: "body-xs/normal",
                                color: "text-subtle",
                                children: `The line marks the target. Each lane leaves room for the largest overshoot of any spring, ${ng(t.overshoot)}.`,
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
let nM = {
    collections: [
        {
            id: "mana",
            name: "Mana",
            groups: [
                {
                    title: "Text",
                    stories: [
                        tZ,
                        {
                            name: "Typography Scales",
                            id: "text-scales",
                            component: function (e) {
                                return (0, n.jsx)(tU.Ar, {
                                    className: tX.H,
                                    children: Object.values(tW.O).map((l) =>
                                        (0, n.jsxs)(
                                            ed.Z,
                                            {
                                                className: tX.N,
                                                children: [
                                                    (0, n.jsx)(d.E, { ...e, variant: l, children: e.children }),
                                                    (0, n.jsx)(d.E, {
                                                        variant: "body-xs/normal",
                                                        color: "text-subtle",
                                                        children: l,
                                                    }),
                                                ],
                                            },
                                            l,
                                        ),
                                    ),
                                });
                            },
                            controls: { children: { label: "Text", type: "text", defaultValue: "Hello, world!" } },
                        },
                    ],
                },
                le,
                a$,
                lc,
                {
                    title: "Toolbar",
                    stories: [
                        {
                            name: "Toolbar",
                            id: "toolbar",
                            component: function () {
                                let [e, l] = o.useState(!1),
                                    [a, t] = o.useState(!1),
                                    i = e ? "Unmute microphone" : "Mute microphone";
                                return (0, n.jsxs)(t3, {
                                    "aria-label": "Message actions",
                                    children: [
                                        (0, n.jsxs)(t3.Group, {
                                            "aria-label": "Response actions",
                                            children: [
                                                (0, n.jsx)(p.$, { variant: "secondary", text: "Reply" }),
                                                (0, n.jsx)(t5.m, {
                                                    text: "More options",
                                                    children: (0, n.jsx)(ll.K, {
                                                        variant: "secondary",
                                                        icon: la.ClydeIcon,
                                                        "aria-label": "More options",
                                                    }),
                                                }),
                                            ],
                                        }),
                                        (0, n.jsx)(t3.Separator, {}),
                                        (0, n.jsxs)(t3.Group, {
                                            "aria-label": "Message options",
                                            children: [
                                                (0, n.jsx)(t5.m, {
                                                    text: i,
                                                    children: (0, n.jsx)(lt.k, {
                                                        icon: ln.MicrophoneIcon,
                                                        selectedIcon: lo.MicrophoneSlashIcon,
                                                        pressed: e,
                                                        "aria-label": i,
                                                        onClick: () => l((e) => !e),
                                                    }),
                                                }),
                                                (0, n.jsx)(lE.S, {
                                                    label: "Include attachments",
                                                    checked: a,
                                                    onChange: t,
                                                }),
                                            ],
                                        }),
                                    ],
                                });
                            },
                            controls: {},
                        },
                    ],
                },
                lM,
                lT,
                lD,
                l_,
                aa,
                tV,
                tC,
                t$,
                ti,
                {
                    title: "InlineNotice",
                    stories: [
                        {
                            name: "InlineNotice",
                            id: "inline-notice",
                            component: function (e) {
                                let {
                                        type: l,
                                        text: a,
                                        withLink: t,
                                        hidden: i,
                                        title: r,
                                        dismissable: s,
                                        ctaText: d,
                                        ctaLoading: u,
                                        role: b,
                                    } = e,
                                    [m, h] = o.useState(!1),
                                    y = t
                                        ? aG.intl.format(aG.t.MOIaNd, {
                                              keyboardNavArticle: "https://support.discord.com",
                                          })
                                        : a;
                                return m
                                    ? (0, n.jsx)(c.B, {
                                          direction: "horizontal",
                                          children: (0, n.jsx)(p.$, {
                                              text: "Reset dismissed notice",
                                              variant: "secondary",
                                              size: "sm",
                                              onClick: () => h(!1),
                                          }),
                                      })
                                    : (0, n.jsx)(lS.w, {
                                          type: l,
                                          hidden: i,
                                          message: y,
                                          title: "" === r ? void 0 : r,
                                          onDismiss: s ? () => h(!0) : void 0,
                                          action: "" === d ? void 0 : { text: d, onClick: () => {}, loading: u },
                                          role: b,
                                      });
                            },
                            controls: aF,
                        },
                    ],
                },
                {
                    title: "GlobalBanner",
                    stories: [
                        {
                            name: "GlobalBanner",
                            id: "global-banner",
                            component: function (e) {
                                let { actionLoading: l, ...a } = e,
                                    [t, i] = o.useState(!1),
                                    [r, s] = o.useState(0),
                                    u = o.useRef(null),
                                    b = !t && (0, lL.S0)(a),
                                    m = (0, z.bG)([O.default], () => (0, ay.iM)(O.default.getCurrentUser()));
                                return (0, n.jsxs)(c.B, {
                                    gap: 16,
                                    children: [
                                        (0, n.jsx)(d.E, {
                                            variant: "body-sm/semibold",
                                            color: "text-feedback-warning",
                                            children:
                                                "Work in progress: GlobalBanner isn't ready for product code yet.",
                                        }),
                                        m ? (0, n.jsx)(aC, { config: a }) : null,
                                        (0, n.jsxs)(c.B, {
                                            direction: "horizontal",
                                            gap: 8,
                                            children: [
                                                (0, n.jsx)(p.$, {
                                                    text: t ? "Show banner" : "Replay enter",
                                                    variant: "secondary",
                                                    size: "sm",
                                                    onClick: () => {
                                                        (i(!1), s((e) => e + 1));
                                                    },
                                                }),
                                                (0, n.jsx)(p.$, {
                                                    text: "Hide",
                                                    variant: "secondary",
                                                    size: "sm",
                                                    disabled: !b,
                                                    onClick: () => u.current?.dismiss(),
                                                }),
                                            ],
                                        }),
                                        t
                                            ? null
                                            : (0, n.jsx)(
                                                  lL.CF,
                                                  { ref: u, config: a, actionLoading: l, onDismiss: () => i(!0) },
                                                  r,
                                              ),
                                    ],
                                });
                            },
                            controls: aN,
                        },
                        {
                            name: "Every type, with countdowns",
                            id: "global-banner-variants",
                            component: function () {
                                return (0, n.jsxs)(c.B, {
                                    gap: 24,
                                    children: [
                                        (0, n.jsx)(d.E, {
                                            variant: "body-sm/semibold",
                                            color: "text-feedback-warning",
                                            children:
                                                "Work in progress: GlobalBanner isn't ready for product code yet.",
                                        }),
                                        (0, n.jsxs)(c.B, {
                                            gap: 12,
                                            children: [
                                                (0, n.jsx)(aS, {
                                                    children:
                                                        "Every type with a title, as in the Figma R2 frames, and a link",
                                                }),
                                                (0, n.jsx)(ab.q, {
                                                    variant: "status",
                                                    type: "critical",
                                                    title: "Someone signed in to your account from a new device,",
                                                    message: "so change your password if it wasn\u2019t you.",
                                                    primaryAction: { text: "Change Password", onClick: () => {} },
                                                    secondaryAction: { text: "Review Devices", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(ab.q, {
                                                    variant: "status",
                                                    type: "warning",
                                                    title: "Discord will be down for maintenance tonight",
                                                    message: "from 10pm to 11pm.",
                                                    link: { text: "Discord Status", href: "https://discordstatus.com" },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(ab.q, {
                                                    variant: "status",
                                                    type: "info",
                                                    leadingAccessory: (0, n.jsx)(ah.BellSlashIcon, {
                                                        size: "refresh_sm",
                                                        color: "currentColor",
                                                    }),
                                                    title: "Desktop notifications are off,",
                                                    message:
                                                        "so turn them on to see new messages while Discord runs in the background.",
                                                    primaryAction: { text: "Turn On Notifications", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(ab.q, {
                                                    variant: "status",
                                                    type: "connected",
                                                    leadingAccessory: "voice",
                                                    title: "You\u2019re in a voice call on your phone,",
                                                    message: "so transfer it here to keep talking from your computer.",
                                                    primaryAction: { text: "Transfer Call", onClick: () => {} },
                                                    secondaryAction: { text: "Stay on Phone", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(ab.q, {
                                                    variant: "promotion",
                                                    type: "nitro",
                                                    leadingAccessory: (0, n.jsx)(Z.NitroWheelIcon, {
                                                        size: "refresh_sm",
                                                        color: "currentColor",
                                                    }),
                                                    title: "Your Nitro trial is ready,",
                                                    message:
                                                        "so start it today to get HD streaming, bigger uploads, and custom profiles.",
                                                    primaryAction: { text: "Start Trial", onClick: () => {} },
                                                    secondaryAction: { text: "Explore Perks", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(ab.q, {
                                                    variant: "promotion",
                                                    type: "expressive",
                                                    leadingAccessory: (0, n.jsx)(am.OrbsIcon, {
                                                        size: "sm",
                                                        color: "currentColor",
                                                    }),
                                                    title: "New Quests are live,",
                                                    message:
                                                        "so complete one to earn Orbs for avatar decorations and profile effects in the Shop.",
                                                    primaryAction: { text: "Browse Quests", onClick: () => {} },
                                                    secondaryAction: { text: "Visit the Shop", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                            ],
                                        }),
                                        (0, n.jsxs)(c.B, {
                                            gap: 12,
                                            children: [
                                                (0, n.jsx)(aS, { children: "Status banners" }),
                                                (0, n.jsx)(ab.q, {
                                                    variant: "status",
                                                    type: "critical",
                                                    message:
                                                        "Your Nitro payment didn\u2019t go through, so update your payment method to keep your perks.",
                                                    primaryAction: { text: "Update Payment", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(ab.q, {
                                                    variant: "status",
                                                    type: "critical",
                                                    message:
                                                        "Verify your email address to keep sending messages and joining servers on Discord.",
                                                    primaryAction: { text: "Verify Email", onClick: () => {} },
                                                }),
                                                (0, n.jsx)(ab.q, {
                                                    variant: "status",
                                                    type: "warning",
                                                    title: "Your version of macOS is no longer supported,",
                                                    message: "so update it to keep getting Discord updates.",
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(ab.q, {
                                                    variant: "status",
                                                    type: "info",
                                                    title: "Streamer Mode is on,",
                                                    message:
                                                        "so your personal details and server invite links are hidden on stream.",
                                                    primaryAction: { text: "Turn Off", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(ab.q, {
                                                    variant: "status",
                                                    type: "connected",
                                                    leadingAccessory: "voice",
                                                    message:
                                                        "You\u2019re in a voice call in General with your mic muted, so unmute when you\u2019re ready to talk.",
                                                    primaryAction: { text: "Unmute Mic", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(ab.q, {
                                                    variant: "status",
                                                    type: "connected",
                                                    leadingAccessory: "video",
                                                    message:
                                                        "You\u2019re in a video call with Wumpus, and your camera is off until you turn it on.",
                                                    primaryAction: { text: "Turn On Camera", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(ab.q, {
                                                    variant: "status",
                                                    type: "connected",
                                                    leadingAccessory: "stage",
                                                    message:
                                                        "You\u2019ve been invited to speak on Stage in Town Hall, so join as a speaker when you\u2019re ready.",
                                                    primaryAction: { text: "Join as Speaker", onClick: () => {} },
                                                    secondaryAction: { text: "Stay in Audience", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                            ],
                                        }),
                                        (0, n.jsxs)(c.B, {
                                            gap: 12,
                                            children: [
                                                (0, n.jsx)(aS, { children: "Promotions" }),
                                                (0, n.jsx)(ab.q, {
                                                    variant: "promotion",
                                                    type: "expressive",
                                                    leadingAccessory: (0, n.jsx)(am.OrbsIcon, {
                                                        size: "sm",
                                                        color: "currentColor",
                                                    }),
                                                    title: "Earn 2x Orbs",
                                                    message:
                                                        "when you complete Quests this week, with no limit on how many you can finish.",
                                                    primaryAction: { text: "Find Quests", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(ab.q, {
                                                    variant: "promotion",
                                                    type: "nitro",
                                                    message:
                                                        "Send a friend Nitro this week, and we\u2019ll add an avatar decoration to their gift.",
                                                    primaryAction: { text: "Send Nitro", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(ab.q, {
                                                    variant: "promotion",
                                                    type: "expressive",
                                                    leadingAccessory: (0, n.jsx)(lL.vy, {}),
                                                    message:
                                                        "Get Discord on your phone and computer to keep up with your friends wherever you are.",
                                                    primaryAction: { text: "Get the App", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(ab.q, {
                                                    variant: "promotion",
                                                    type: "expressive",
                                                    leadingAccessory: (0, n.jsx)(lL.lv, {}),
                                                    message:
                                                        "New avatar decorations and profile effects just landed in the Shop, including a Wumpus set.",
                                                    primaryAction: { text: "Visit the Shop", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(ab.q, {
                                                    variant: "promotion",
                                                    type: "nitro",
                                                    leadingAccessory: (0, n.jsx)(Z.NitroWheelIcon, {
                                                        size: "md",
                                                        color: "currentColor",
                                                    }),
                                                    message:
                                                        "Your Nitro trial ends in 3 days, but you can keep your perks for less with a yearly plan.",
                                                    primaryAction: { text: "Get Nitro", onClick: () => {} },
                                                    secondaryAction: { text: "Compare Plans", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(ab.q, {
                                                    variant: "promotion",
                                                    type: "nitro",
                                                    title: "Come back to Nitro",
                                                    message:
                                                        "and pick up custom profiles, HD streaming, and bigger uploads where you left off.",
                                                    primaryAction: { text: "Get Nitro", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                            ],
                                        }),
                                        (0, n.jsx)(aI, {}),
                                    ],
                                });
                            },
                            controls: {},
                        },
                    ],
                },
                {
                    title: "Countdown",
                    stories: [
                        {
                            name: "Countdown",
                            id: "countdown",
                            component: function (e) {
                                return (0, n.jsxs)(c.B, {
                                    gap: 16,
                                    children: [
                                        (0, n.jsx)(d.E, {
                                            variant: "body-sm/semibold",
                                            color: "text-feedback-warning",
                                            children: "Work in progress: Countdown isn't ready for product code yet.",
                                        }),
                                        (0, n.jsx)(lG, { ...e }, e.endTime),
                                    ],
                                });
                            },
                            controls: lq,
                        },
                        {
                            name: "Appearances, sizes, and colors",
                            id: "countdown-variants",
                            component: function () {
                                let e = (0, lL.A8)(2763e5);
                                return (0, n.jsxs)(c.B, {
                                    gap: 24,
                                    children: [
                                        (0, n.jsx)(d.E, {
                                            variant: "body-sm/semibold",
                                            color: "text-feedback-warning",
                                            children: "Work in progress: Countdown isn't ready for product code yet.",
                                        }),
                                        (0, n.jsx)("div", {
                                            className: lR.t,
                                            children: (0, n.jsx)(c.B, {
                                                gap: 16,
                                                children: lP.flatMap((l) =>
                                                    lz.map((a) =>
                                                        (0, n.jsxs)(
                                                            c.B,
                                                            {
                                                                gap: 8,
                                                                children: [
                                                                    (0, n.jsx)(lF, {
                                                                        onBackdrop: !0,
                                                                        children: `${l.label}, ${a.label}`,
                                                                    }),
                                                                    (0, n.jsxs)(c.B, {
                                                                        direction: "horizontal",
                                                                        gap: 12,
                                                                        align: "center",
                                                                        children: [
                                                                            lO.map((t) =>
                                                                                (0, n.jsx)(
                                                                                    l$,
                                                                                    {
                                                                                        endsAt: e,
                                                                                        appearance: l.value,
                                                                                        size: a.value,
                                                                                        variant: t.value,
                                                                                    },
                                                                                    t.value,
                                                                                ),
                                                                            ),
                                                                            "timer" === l.value
                                                                                ? lO.map((l) =>
                                                                                      (0, n.jsx)(
                                                                                          l$,
                                                                                          {
                                                                                              endsAt: e,
                                                                                              appearance: "timer",
                                                                                              size: a.value,
                                                                                              variant: l.value,
                                                                                              showDays: !0,
                                                                                              showSeconds: !0,
                                                                                          },
                                                                                          `${l.value}-full`,
                                                                                      ),
                                                                                  )
                                                                                : null,
                                                                            lO.map((t) =>
                                                                                (0, n.jsx)(
                                                                                    l$,
                                                                                    {
                                                                                        endsAt: e,
                                                                                        appearance: l.value,
                                                                                        size: a.value,
                                                                                        variant: t.value,
                                                                                        showIcon: !1,
                                                                                    },
                                                                                    `${t.value}-no-icon`,
                                                                                ),
                                                                            ),
                                                                        ],
                                                                    }),
                                                                ],
                                                            },
                                                            `${l.value}-${a.value}`,
                                                        ),
                                                    ),
                                                ),
                                            }),
                                        }),
                                        (0, n.jsxs)(c.B, {
                                            gap: 8,
                                            children: [
                                                (0, n.jsx)(lF, { children: "sm next to a Badge, in a Shop listing" }),
                                                lP.map((l) =>
                                                    (0, n.jsxs)(
                                                        c.B,
                                                        {
                                                            direction: "horizontal",
                                                            gap: 8,
                                                            align: "center",
                                                            children: [
                                                                (0, n.jsx)(d.E, {
                                                                    variant: "body-md/semibold",
                                                                    color: "text-strong",
                                                                    children: "Winter Bundle",
                                                                }),
                                                                (0, n.jsx)(e6.E, { type: "new", variant: "secondary" }),
                                                                (0, n.jsx)(l$, {
                                                                    endsAt: e,
                                                                    appearance: l.value,
                                                                    size: "sm",
                                                                    variant: "overlay-secondary",
                                                                }),
                                                            ],
                                                        },
                                                        l.value,
                                                    ),
                                                ),
                                            ],
                                        }),
                                    ],
                                });
                            },
                            controls: {},
                        },
                    ],
                },
                aQ,
                tL,
                tO,
                tv,
                tj,
                {
                    title: "Toast",
                    stories: [
                        {
                            name: "Toast",
                            id: "toast",
                            component: function (e) {
                                let { text: l } = e;
                                return (0, n.jsxs)(c.B, {
                                    gap: 12,
                                    children: [
                                        (0, n.jsx)(tY.y, { text: l, variant: "default" }),
                                        (0, n.jsx)(tY.y, {
                                            text: l,
                                            variant: "default",
                                            icon: lI.CircleInformationIcon,
                                        }),
                                        (0, n.jsx)(tY.y, {
                                            text: l,
                                            variant: "default",
                                            icon: lI.CircleInformationIcon,
                                            iconColor: b.A.colors.ICON_BRAND,
                                            secondaryIconColor: b.A.colors.ICON_DEFAULT,
                                        }),
                                        (0, n.jsx)(tY.y, {
                                            text: l,
                                            variant: "default",
                                            icon: U.StarIcon,
                                            iconColor: b.A.colors.ICON_BRAND,
                                        }),
                                        (0, n.jsx)(tY.y, { text: l, variant: "success" }),
                                        (0, n.jsx)(tY.y, { text: l, variant: "critical" }),
                                    ],
                                });
                            },
                            controls: { text: t1 },
                        },
                        {
                            name: "Toasts with entities",
                            id: "toast-entities",
                            component: function (e) {
                                let { text: l } = e,
                                    a = (0, z.bG)([tQ.Ay, eB.A], () =>
                                        tQ.Ay.getFlattenedGuildIds()
                                            .map((e) => eB.A.getGuild(e))
                                            .find((e) => e?.icon != null),
                                    ),
                                    t = tJ.Ay.getURL("\uD83D\uDC4B"),
                                    o = tJ.Ay.getURL("\uD83D\uDD25");
                                return (0, n.jsxs)(c.B, {
                                    gap: 12,
                                    children: [
                                        (0, n.jsx)(tY.y, {
                                            text: l,
                                            icon:
                                                "" !== t
                                                    ? { type: "emoji", src: t, alt: "\uD83D\uDC4B" }
                                                    : { type: "emoji", unicode: "\uD83D\uDC4B" },
                                        }),
                                        (0, n.jsx)(tY.y, {
                                            text: l,
                                            icon:
                                                "" !== o
                                                    ? { type: "emoji", src: o, alt: "\uD83D\uDD25" }
                                                    : { type: "emoji", unicode: "\uD83D\uDD25" },
                                        }),
                                        (0, n.jsx)(tY.y, {
                                            text: l,
                                            icon: {
                                                type: "avatar",
                                                src: "https://cdn.discordapp.com/embed/avatars/0.png",
                                                alt: "Nelly",
                                            },
                                        }),
                                        null != a &&
                                            (0, n.jsx)(tY.y, {
                                                text: a.name,
                                                icon: { type: "guild", src: (0, tK.Iv)(a, 48), name: a.name },
                                            }),
                                        t0.map((e) =>
                                            (0, n.jsx)(
                                                tY.y,
                                                { text: e, icon: { type: "guild", src: null, name: e } },
                                                e,
                                            ),
                                        ),
                                    ],
                                });
                            },
                            controls: { text: t1 },
                        },
                    ],
                },
                t7,
                lv,
                t_,
                ap,
                nl,
                {
                    title: "Rive Animations",
                    stories: [
                        {
                            name: "All Animations",
                            id: "rive-all-animations",
                            component: function () {
                                let [e, l] = o.useState(!0),
                                    a = o.useContext(u.C),
                                    [t, i] = o.useState(0),
                                    r = o.useMemo(
                                        () => ({ ...a, reducedMotion: { ...a.reducedMotion, enabled: e } }),
                                        [a, e],
                                    );
                                return (0, n.jsxs)(u.C.Provider, {
                                    value: r,
                                    children: [
                                        (0, n.jsx)("div", {
                                            className: tw.QT,
                                            children: (0, n.jsxs)(c.B, {
                                                gap: 8,
                                                children: [
                                                    (0, n.jsx)(lm.d, {
                                                        onChange: () => l((e) => !e),
                                                        label: "Force reduced motion",
                                                        checked: e,
                                                    }),
                                                    (0, n.jsx)(p.$, {
                                                        onClick: () => i((e) => e + 1),
                                                        text: "Reset animations",
                                                    }),
                                                ],
                                            }),
                                        }),
                                        (0, n.jsx)(
                                            "div",
                                            {
                                                className: tw.Vg,
                                                children: tk.map((e) => {
                                                    let { name: l, Component: a } = e;
                                                    return (0, n.jsxs)(
                                                        "div",
                                                        {
                                                            className: tw.Hn,
                                                            children: [
                                                                (0, n.jsx)("div", {
                                                                    className: tw.k$,
                                                                    children: (0, n.jsx)(a, {
                                                                        style: { width: "100%", height: "100%" },
                                                                    }),
                                                                }),
                                                                (0, n.jsx)(d.E, {
                                                                    variant: "body-xs/normal",
                                                                    color: "text-subtle",
                                                                    className: tw.Pf,
                                                                    children: l,
                                                                }),
                                                            ],
                                                        },
                                                        l,
                                                    );
                                                }),
                                            },
                                            t,
                                        ),
                                    ],
                                });
                            },
                        },
                    ],
                },
                { title: "Animated Asset", stories: [B] },
                {
                    title: "Motion",
                    stories: [
                        {
                            name: "Spring tokens",
                            id: "spring-motion-tokens",
                            component: function (e) {
                                let { springName: l, forceReducedMotion: a } = e,
                                    [t, i] = o.useState(0),
                                    r =
                                        nh.find((e) => {
                                            let { name: a } = e;
                                            return a === l;
                                        }) ?? nh[0],
                                    s = o.useMemo(() => {
                                        let e;
                                        return {
                                            overshoot:
                                                Math.max(
                                                    1,
                                                    ...(e = nh.flatMap((e) => {
                                                        let { config: l } = e;
                                                        return nu(nx(l)).stops.map((e) => {
                                                            let { value: l } = e;
                                                            return l;
                                                        });
                                                    })),
                                                ) - 1,
                                            undershoot: -Math.min(0, ...e),
                                        };
                                    }, []),
                                    b = o.useContext(u.C),
                                    m = o.useMemo(
                                        () => ({
                                            ...b,
                                            reducedMotion: {
                                                ...b.reducedMotion,
                                                enabled: a || b.reducedMotion.enabled,
                                            },
                                        }),
                                        [b, a],
                                    );
                                return (0, n.jsx)(u.C.Provider, {
                                    value: m,
                                    children: (0, n.jsxs)(c.B, {
                                        gap: 16,
                                        children: [
                                            (0, n.jsxs)(c.B, {
                                                direction: "horizontal",
                                                gap: 8,
                                                align: "center",
                                                wrap: !0,
                                                children: [
                                                    (0, n.jsx)(p.$, {
                                                        text: "Replay",
                                                        variant: "secondary",
                                                        size: "sm",
                                                        onClick: () => i((e) => e + 1),
                                                    }),
                                                    (0, n.jsx)(d.E, {
                                                        variant: "body-sm/normal",
                                                        color: "text-subtle",
                                                        children: m.reducedMotion.enabled
                                                            ? "Reduced motion is on, so the boxes jump to the end and no react-spring trace is recorded."
                                                            : "Each run starts all three boxes from react-spring\u2019s start time and records a new react-spring trace.",
                                                    }),
                                                ],
                                            }),
                                            (0, n.jsx)(nk, { token: r, runId: t, range: s }, r.constantName),
                                        ],
                                    }),
                                });
                            },
                            controls: {
                                springName: {
                                    label: "Spring",
                                    hint: "Design\u2019s primitives are grouped by bounce, from the fastest speed to the slowest.",
                                    type: "select",
                                    defaultValue: "subtle",
                                    options: nh.map((e) => {
                                        let { name: l } = e;
                                        return { label: l, value: l };
                                    }),
                                },
                                forceReducedMotion: {
                                    label: "Force reduced motion",
                                    hint: "Off follows your own reduced motion setting.",
                                    type: "boolean",
                                    defaultValue: !1,
                                },
                            },
                        },
                    ],
                },
            ],
        },
        eQ,
    ],
};
