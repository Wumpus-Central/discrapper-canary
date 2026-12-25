t.d(l, { playgroundConfig: () => ix });
var a = {};
(t.r(a), t.d(a, { PhoenixToggleBurstAnimation: () => I }), t(323874), t(14289), t(35956));
var n = t(477900),
    o = t(582128),
    i = t(503698),
    r = t.n(i),
    s = t(621466),
    d = t(834730),
    u = t(844222),
    c = t(331322),
    p = t(43990),
    b = t(646514);
(t(134528), t(947204));
var m = t(941861);
function h(e) {
    var l;
    let t,
        a,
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
                (a =
                    (t = "string" == typeof (l = r) ? l.split("/").map(Number) : [l ?? 0 / 0]).length <= 2
                        ? t[0] / (t[1] ?? 1)
                        : 0 / 0),
            ) && a > 0
                ? a
                : void 0) ?? n.width / n.height,
        p = { width: "100%", aspectRatio: c };
    return (
        null != o ? (p = { width: o, aspectRatio: c }) : null != i && (p = { height: i, aspectRatio: c }),
        { style: p, predicted: { ratio: c, width: u ?? ("number" == typeof i ? i * c : void 0) }, measured: d }
    );
}
function f(e, l, t) {
    let a = l.width / l.height / e;
    return ("crop" === t ? a < 1 : a >= 1) ? 1 : a;
}
let x = {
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
function y(e, l, t) {
    return {
        left: t(e.left, l.width),
        top: t(e.top, l.height),
        right: t(e.right, l.width),
        bottom: t(e.bottom, l.height),
    };
}
function g(e, l) {
    function t(e) {
        return l ? `${e}%` : e;
    }
    return { left: t(e.left), top: t(e.top), width: t(e.right - e.left), height: t(e.bottom - e.top) };
}
let v = [480, 720, 1080, 1440];
function C(e, l) {
    switch (l) {
        case "webm":
            return e.webmUrl;
        case "mp4":
            return e.mp4Url;
        case "hevc":
            return e.hevcUrl;
    }
}
let j = { renderer: "poster" },
    w = { webm: "video/webm", mp4: "video/mp4", hevc: 'video/mp4; codecs="hvc1"' };
function S(e, l) {
    let t = l.filter((l) => null != C(e, l));
    return t.length > 0 ? { renderer: "video", formats: t } : null;
}
function V(e) {
    return (e.webpSizes?.length ?? 0) > 0 ? { renderer: "image", formats: ["webp"] } : null;
}
var k = t(963158);
function E(e) {
    var l, t, a, i, s, d, c;
    let p,
        {
            asset: b,
            width: E,
            height: M,
            aspectRatio: I,
            fit: R = "crop",
            anchor: D = b.anchor ?? "center",
            padColor: A = b.padColor ?? "transparent",
            autoPlay: T = !0,
            loop: B = !0,
            paused: N = !1,
            pauseWhenOffscreen: P = !0,
            onEnded: L,
            onLoad: O,
            onError: F,
            className: z,
            "aria-label": $,
            "aria-hidden": _,
        } = e,
        [G, W] = o.useState(null),
        q = o.useRef(null),
        H = o.useContext(u.C).reducedMotion.enabled,
        U = (0, m.Cz)(P ? G : null),
        [K, X] = o.useState(null),
        [Z, Y] = o.useState(null),
        Q = o.useMemo(() => {
            var e;
            return (function (e, l) {
                let { maskedVideo: t = !1 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                if (e.hasAlpha)
                    switch (l) {
                        case "chromium":
                        case "firefox":
                            return S(e, ["webm"]) ?? j;
                        case "safari":
                        case "ios":
                            return S(e, ["hevc"]) ?? V(e) ?? j;
                        case "android":
                            var a;
                            return (
                                (t
                                    ? ((a = e),
                                      (a.maskedVideoSizes?.length ?? 0) > 0 ? { renderer: "masked-video" } : null)
                                    : null) ??
                                V(e) ??
                                j
                            );
                    }
                switch (l) {
                    case "ios":
                        return S(e, ["mp4"]) ?? j;
                    case "chromium":
                    case "firefox":
                    case "safari":
                    case "android":
                        return S(e, ["webm", "mp4"]) ?? j;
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
        J = T && !N && U,
        [ee, el] = o.useState(void 0),
        et = {
            asset: b,
            width: E,
            height: M,
            aspectRatio: I,
            fit: R,
            pixelRatio: window.devicePixelRatio,
            measured: ee,
        },
        ea = (function (e) {
            var l, t, a, n, o, i;
            let r,
                s,
                d,
                u,
                c,
                p,
                { asset: b, fit: m, anchor: v, padColor: C, pixelRatio: j } = e,
                { style: w, predicted: S, measured: V } = h(e),
                k = V?.ratio ?? S.ratio,
                E = V?.width ?? S.width,
                M =
                    null == k
                        ? void 0
                        : ((l = (function (e, l, t, a) {
                              let n = f(e, l, t),
                                  o = (n * e * l.height) / l.width,
                                  { x: i, y: r } = x[a],
                                  s = (1 - n) * i,
                                  d = (1 - o) * r;
                              return { left: s, top: d, right: s + n, bottom: d + o };
                          })(k, b, m, v)),
                          (t = V),
                          (a = m),
                          (n = j),
                          (r = null == t),
                          (d = y(l, (s = t ?? { width: 100, height: 100 }), (e, l) => e * l)),
                          {
                              mediaRect: g(
                                  (u =
                                      r || "pad" !== a
                                          ? d
                                          : y(d, s, (e, l) => {
                                                var t, a, o;
                                                return (
                                                    (t = e),
                                                    (a = l),
                                                    t * (o = n) < 0.5
                                                        ? 0
                                                        : (a - t) * o < 0.5
                                                          ? a
                                                          : Math.round(t * o) / o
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
                              ].filter((e) => e.right - e.left > 1e-6 && e.bottom - e.top > 1e-6)).map((e) => g(e, r)),
                          }),
                { x: I, y: R } = x[v];
            return {
                boxStyle: w,
                objectFitStyle: {
                    objectFit: "crop" === m ? "cover" : "contain",
                    objectPosition: `${100 * I}% ${100 * R}%`,
                },
                mediaRect: M?.mediaRect,
                padRects: "pad" === m && "transparent" !== C && null != M ? M.padRects : [],
                mediaPixelWidth: null == E || null == k ? void 0 : E * f(k, b, m),
            };
        })({ ...et, anchor: D, padColor: A }),
        en = (function (e) {
            let { asset: l, fit: t, pixelRatio: a, canMeasure: n = !0, usePlainPoster: o = !1 } = e,
                { predicted: i, measured: r } = h(e),
                s = { url: l.posterUrl, isProxy: !1 };
            if (o) return s;
            if (null == r && n) return { url: void 0, isProxy: !1 };
            let d = r?.ratio ?? i.ratio,
                u = r?.width ?? i.width;
            if (null == d || null == u) return s;
            let c = (function (e, l) {
                let t = v.find((e) => e >= l);
                if (null == t || t >= e.width) return;
                let a = Math.round((t * e.height) / e.width);
                if (a < 1 || a > 4096) return;
                let n = new URLSearchParams({ width: String(t), height: String(a) });
                return `${e.posterUrl}${e.posterUrl.includes("?") ? "&" : "?"}${n}`;
            })(l, u * f(d, l, t) * a);
            return null == c ? s : { url: c, isProxy: !0 };
        })({ ...et, canMeasure: "u" > typeof ResizeObserver, usePlainPoster: Z === b });
    ((l = G),
        (t = el),
        o.useEffect(() => {
            if (null == l || "u" < typeof ResizeObserver) return;
            let e = new ResizeObserver((e) => {
                let [l] = e,
                    { width: a, height: n } = l.contentRect;
                a <= 0 || n <= 0 || t((e) => (e?.width === a && e.height === n ? e : { width: a, height: n }));
            });
            return (e.observe(l), () => e.disconnect());
        }, [l, t]));
    let eo = {
            className: k.$_,
            style:
                ((a = ea),
                "pad" !== R || null == a.mediaRect ? a.objectFitStyle : { ...a.mediaRect, objectFit: "cover" }),
        },
        ei = !0 === en.isProxy,
        er =
            ((i = Q.renderer),
            (s = H || K === b),
            (d = J),
            s || "poster" === i || ("image" === i && !d) ? "poster" : i);
    o.useEffect(() => {
        let e = q.current;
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
            (X(b), F?.());
        }, [b, F]),
        ed = o.useCallback(() => {
            ei ? Y(b) : F?.();
        }, [b, ei, F, Y]);
    if ("video" === er && "video" === Q.renderer)
        p = (0, n.jsx)("video", {
            ref: q,
            ...eo,
            poster: en.url,
            muted: !0,
            playsInline: !0,
            loop: B,
            preload: "auto",
            disablePictureInPicture: !0,
            onLoadedData: O,
            onEnded: L,
            onError: es,
            children: Q.formats.map((e, l) =>
                (0, n.jsx)(
                    "source",
                    { src: C(b, e), type: w[e], onError: l === Q.formats.length - 1 ? es : void 0 },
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
                          sizes: null == (c = ea.mediaPixelWidth) ? "100vw" : `${Math.ceil(c)}px`,
                          onError: es,
                      }
                    : { src: en.url, onError: ed };
        p = (0, n.jsx)("img", { ...eo, ...l, alt: "", draggable: !1, onLoad: O });
    }
    return (0, n.jsxs)("div", {
        ref: W,
        className: r()(k.kL, z),
        style: ea.boxStyle,
        role: !0 === _ ? void 0 : "img",
        "aria-label": $,
        "aria-hidden": _,
        children: [
            ea.padRects.map((e) => {
                var l;
                return (0, n.jsx)(
                    "div",
                    {
                        role: "presentation",
                        className: k.eV,
                        style: { ...e, backgroundColor: "string" == typeof (l = A) ? l : l.css },
                    },
                    `${e.left},${e.top}`,
                );
            }),
            p,
        ],
    });
}
let M = {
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
function I(e) {
    return (0, n.jsx)(E, { ...e, asset: M });
}
I.asset = M;
var R = t(406117);
let D = "token",
    A = "asset-default",
    T = Object.values(a);
function B(e) {
    let { Animation: l, ...t } = e,
        { fit: a, autoPlay: i, loop: m, paused: h, pauseWhenOffscreen: f } = t,
        { asset: x } = l,
        y = t.anchor === A ? void 0 : t.anchor,
        g = (function (e) {
            if (e !== A) return e === D ? b.A.colors.BACKGROUND_BASE_LOW : e;
        })(t.padColor),
        v = o.useRef(null),
        [C, j] = o.useState(0),
        [w, S] = o.useState("");
    o.useEffect(() => {
        function e() {
            S(
                (function (e, l) {
                    let t = e?.firstElementChild;
                    if (!(0, s.vq)(t, HTMLElement)) return "Nothing rendered";
                    let { width: a, height: n } = t.getBoundingClientRect(),
                        o = `box ${Math.round(a)}\xd7${Math.round(n)} px`,
                        i = t.querySelector("video"),
                        r = t.querySelector("img"),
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
                })(v.current, x),
            );
        }
        e();
        let l = window.setInterval(e, N);
        return () => window.clearInterval(l);
    }, [x]);
    let V = o.useContext(u.C),
        k = o.useMemo(
            () => ({
                ...V,
                reducedMotion: { ...V.reducedMotion, enabled: t.forceReducedMotion || V.reducedMotion.enabled },
            }),
            [V, t.forceReducedMotion],
        ),
        E = {
            width: L(t.width),
            height: L(t.height),
            aspectRatio: (function (e) {
                let l = e?.trim() ?? "";
                if ("" !== l) return l.includes("/") ? l : Number(l);
            })(t.aspectRatio),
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
                        onClick: () => j((e) => e + 1),
                    }),
                    (0, n.jsx)(d.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        children: "Drag the stage's corner to resize it.",
                    }),
                ],
            }),
            (0, n.jsx)("div", {
                ref: v,
                className: r()(R.dw, { [R.WY]: t.checkerboard }),
                style: { width: `${t.stageWidth}%`, height: L(t.stageHeight) },
                children: (0, n.jsx)(u.C.Provider, {
                    value: k,
                    children: (0, n.jsx)(
                        l,
                        {
                            ...E,
                            fit: a,
                            anchor: y,
                            padColor: g,
                            autoPlay: i,
                            loop: m,
                            paused: h,
                            pauseWhenOffscreen: f,
                            className: t.showBoxEdge ? R.H : void 0,
                            "aria-label": `${x.name} animation`,
                        },
                        C,
                    ),
                }),
            }),
            (0, n.jsx)(d.E, { variant: "body-sm/normal", color: "text-subtle", children: w }),
        ],
    });
}
let N = 250,
    P = {
        name: "Animated Asset",
        id: "animated-asset",
        component: function (e) {
            let l = T.find((l) => l.asset.name === e.assetName) ?? T[0];
            return null == l
                ? (0, n.jsx)(d.E, {
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children:
                          "No animated assets yet. They show up here once the asset pipeline has generated their components.",
                  })
                : (0, n.jsx)(B, { ...e, Animation: l });
        },
        controls: {
            assetName: {
                label: "Asset",
                hint: "The generated component for each asset in the manifest.",
                type: "select",
                defaultValue: T[0]?.asset.name ?? "",
                options: T.map((e) => {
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
                defaultValue: A,
                options: [
                    { label: "Asset default", value: A },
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
                defaultValue: A,
                options: [
                    { label: "Asset default", value: A },
                    { label: "Transparent", value: "transparent" },
                    { label: "Opaque #RRGGBB", value: "#5865f2" },
                    { label: "Translucent #RRGGBBAA", value: "#5865f280" },
                    { label: "Token: background base low", value: D },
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
function L(e) {
    let l = e?.trim() ?? "";
    if ("" !== l) return /^\d+(\.\d+)?$/.test(l) ? Number(l) : l;
}
var O = t(855986),
    F = t(287809),
    z = t(97808),
    $ = t(818348),
    _ = t(778712);
let G = {
    id: "avatar",
    name: "Avatar",
    component: function (e) {
        let { size: l = _._3.SIZE_48, status: t, isVR: a = !1, isMobile: o = !1 } = e,
            { user: i } = (0, O.cf)([F.default], () => ({ user: F.default.getCurrentUser() })),
            r = Number(l.split("_")[1]);
        return (0, n.jsx)(z.eu, {
            src: i?.getAvatarURL(void 0, r),
            size: l,
            "aria-label": "Sample User",
            status: t,
            isVR: a,
            isMobile: o,
        });
    },
    controls: {
        size: {
            type: "select",
            label: "Size",
            defaultValue: _._3.SIZE_48,
            options: Object.keys(_._3).map((e) => ({ label: e, value: _._3[e] })),
        },
        status: {
            type: "select",
            label: "Status",
            defaultValue: null,
            options: [{ label: "None", value: null }].concat(
                Object.keys($.cl).map((e) => ({ label: e, value: $.cl[e] })),
            ),
        },
        isVR: { type: "boolean", label: "VR", defaultValue: !1 },
        isMobile: { type: "boolean", label: "Mobile", defaultValue: !1 },
    },
};
var W = t(812993),
    q = t(782603),
    H = t(27232),
    U = t(933832),
    K = t(194261),
    X = t(403581),
    Z = t(534514);
let Y = Object.keys(W.EG),
    Q = [
        { label: "Round", value: "ROUND" },
        { label: "Round Left", value: "ROUND_LEFT" },
        { label: "Round Right", value: "ROUND_RIGHT" },
        { label: "Square", value: "SQUARE" },
    ],
    J = {
        bell: q.BellIcon,
        star: H.StarIcon,
        checkmark: U.CheckmarkLargeIcon,
        lock: K.LockIcon,
        nitro: X.NitroWheelIcon,
    };
function ee(e) {
    return null != e && "" !== e ? e : void 0;
}
let el = {
        shape: { label: "Shape", type: "select", defaultValue: "ROUND", options: Q },
        color: { label: "Background color", type: "color", defaultValue: void 0 },
        disableColor: { label: "Disable background color", type: "boolean", defaultValue: !1 },
    },
    et = {
        name: "NumberBadge",
        id: "number-badge",
        component: function (e) {
            let { count: l, shape: t, color: a, disableColor: o } = e;
            return (0, n.jsx)(W.hV, { count: l, shape: W.EG[t], color: ee(a), disableColor: o });
        },
        controls: { count: { label: "Count", type: "number", defaultValue: 5, minValue: 0 }, ...el },
    },
    ea = {
        name: "IconBadge",
        id: "icon-badge",
        component: function (e) {
            let { icon: l, shape: t, color: a, disableColor: o } = e,
                i = J[l];
            return o
                ? (0, n.jsx)(W.fk, { icon: i, shape: W.EG[t], disableColor: !0, "aria-label": l })
                : (0, n.jsx)(W.fk, { icon: i, shape: W.EG[t], color: ee(a), "aria-label": l });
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
var eo = t(237528),
    ei = t(289049);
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
var ed = t(993077),
    eu = t(235986),
    ec = t(244367),
    ep = t(742158),
    eb = t(503994);
ed.Z.Types;
function em(e) {
    let l,
        t,
        {
            type: a = ed.Z.Types.DANGER,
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
        let { position: e, ...t } = o;
        ((l = (0, n.jsx)(eu.A.Child, {
            grow: 0,
            shrink: 0,
            children: (0, n.jsx)("img", { alt: "", className: r()(eb.Kk, d), ...t }),
        })),
            "right" === e && (m = eu.A.Direction.HORIZONTAL_REVERSE));
    } else null != i && (t = i);
    let h = !0;
    return (
        a === ed.Z.Types.PRIMARY && (h = !1),
        (0, n.jsx)(ed.Z, {
            className: r()(eb.RJ, s),
            type: a,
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
                            t,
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
                let { type: l, title: t, body: a, hasButton: o } = e,
                    i = o ? (0, n.jsx)(p.$, { text: "Action" }) : void 0;
                return (0, n.jsx)(em, { "data-migration-pending": !0, type: l, title: t, body: a, button: i });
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
                let { children: l, disabled: t, required: a, errorMessage: o } = e,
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
                                        disabled: t,
                                        required: a,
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
var ef = t(22231),
    ex = t(366605),
    ey = t(624479),
    eg = t(625903),
    ev = t(509434),
    eC = t(241326),
    ej = t(954040),
    ew = t(165862),
    eS = t(477782),
    eV = t(630271);
let ek = {
    title: "Menu",
    stories: [
        {
            name: "Menu",
            id: "menu",
            component: function (e) {
                let {
                        variant: l,
                        hideScroller: t,
                        showGroups: a,
                        showCheckboxItems: i,
                        showRadioItems: r,
                        showSwitchItems: s,
                        showSubmenus: d,
                        showIcons: u,
                        showShortcuts: c,
                        showSubtext: b,
                        showDisabledItems: m,
                        showColoredItems: h,
                        showLoading: f,
                        showTrailingIndicator: x,
                        dangerItemColor: y,
                    } = e,
                    [g, v] = o.useState(!0),
                    [C, j] = o.useState(!1),
                    [w, S] = o.useState("text"),
                    [V, k] = o.useState("cozy"),
                    [E, M] = o.useState(!0),
                    I = o.useRef(null);
                return (0, n.jsxs)("div", {
                    className: eV.k,
                    children: [
                        !E && (0, n.jsx)(p.$, { text: "Open Menu", onClick: () => M(!0) }),
                        (0, n.jsx)(ej.Y, {
                            renderPopout: (e) => {
                                let { closePopout: o } = e;
                                return (0, n.jsxs)(ew.W, {
                                    "data-menu-migrated": !0,
                                    navId: "menu-story",
                                    "aria-label": "Story Menu",
                                    variant: l,
                                    hideScroller: t,
                                    onClose: o,
                                    onSelect: () => {},
                                    children: [
                                        (0, n.jsx)(eS.Dr, {
                                            id: "edit",
                                            label: "Edit Message",
                                            icon: u ? ef.PencilIcon : void 0,
                                            leadingAccessory: u ? { type: "icon", icon: ef.PencilIcon } : void 0,
                                            shortcut: c ? "\u2318E" : void 0,
                                            action: () => {},
                                        }),
                                        (0, n.jsx)(eS.Dr, {
                                            id: "pin",
                                            label: "Pin Message",
                                            icon: u ? ex.PinIcon : void 0,
                                            leadingAccessory: u ? { type: "icon", icon: ex.PinIcon } : void 0,
                                            subtext: b ? "Pin this message to the channel" : void 0,
                                            badge: "beta",
                                            loading: f,
                                            action: () => {},
                                        }),
                                        (0, n.jsx)(eS.Dr, {
                                            id: "copy",
                                            label: "Copy Message Link",
                                            icon: u ? ey.CopyIcon : void 0,
                                            leadingAccessory: u ? { type: "icon", icon: ey.CopyIcon } : void 0,
                                            badge: "new",
                                            action: () => {},
                                        }),
                                        m &&
                                            (0, n.jsx)(eS.Dr, {
                                                id: "disabled",
                                                label: "Disabled Item",
                                                icon: u ? eg.SettingsIcon : void 0,
                                                leadingAccessory: u ? { type: "icon", icon: eg.SettingsIcon } : void 0,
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
                                                        trailingIndicator: x
                                                            ? { type: "icon", icon: ev.LinkExternalSmallIcon }
                                                            : void 0,
                                                        action: () => {},
                                                    }),
                                                    (0, n.jsx)(eS.Dr, {
                                                        id: "premium-item",
                                                        label: "Premium Item",
                                                        color: "premium",
                                                        icon: u ? eg.SettingsIcon : void 0,
                                                        leadingAccessory: u
                                                            ? { type: "icon", icon: eg.SettingsIcon }
                                                            : void 0,
                                                        action: () => {},
                                                    }),
                                                    (0, n.jsx)(eS.Dr, {
                                                        id: "success-item",
                                                        label: "Success Item",
                                                        color: "success",
                                                        icon: u ? eg.SettingsIcon : void 0,
                                                        leadingAccessory: u
                                                            ? { type: "icon", icon: eg.SettingsIcon }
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
                                                        icon: u ? eg.SettingsIcon : void 0,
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
                                                        checked: g,
                                                        action: () => v(!g),
                                                    }),
                                                    (0, n.jsx)(eS.sL, {
                                                        id: "mute",
                                                        label: "Mute Channel",
                                                        checked: C,
                                                        action: () => j(!C),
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
                                                        checked: g,
                                                        action: () => v(!g),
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
                                                                checked: "text" === w,
                                                                action: () => S("text"),
                                                            }),
                                                            (0, n.jsx)(eS.iD, {
                                                                id: "radio-voice",
                                                                group: "channel-type",
                                                                label: "Voice Channel",
                                                                checked: "voice" === w,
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
                                                                checked: "cozy" === V,
                                                                action: () => k("cozy"),
                                                            }),
                                                            (0, n.jsx)(eS.iD, {
                                                                id: "radio-compact",
                                                                group: "view-mode",
                                                                label: "Compact",
                                                                checked: "compact" === V,
                                                                action: () => k("compact"),
                                                            }),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                        a &&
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
                                            color: y,
                                            icon: u ? eC.TrashIcon : void 0,
                                            action: () => {},
                                        }),
                                    ],
                                });
                            },
                            position: "bottom",
                            align: "center",
                            shouldShow: !0,
                            targetElementRef: I,
                            onRequestClose: () => M(!1),
                            children: () =>
                                (0, n.jsx)("div", {
                                    ref: I,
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
var eE = t(417098),
    eM = t(652215);
let eI = Object.keys(eE.Hv);
function eR(e) {
    return e
        .toLowerCase()
        .split("_")
        .map((e) => e.charAt(0).toUpperCase() + e.slice(1))
        .join(" ");
}
let eD = eM.kqX.LAUNCH_GAME_FAILURE,
    eA = {
        name: "Notice",
        id: "notice",
        component: function (e) {
            let {
                    message: l,
                    color: t,
                    actions: a,
                    actionLabel: o,
                    minorButtons: i,
                    dismissible: r,
                    customBackground: s,
                    customText: d,
                } = e,
                u = "CUSTOM" === t,
                c = {};
            return (
                u && null != s && "" !== s && (c.backgroundColor = s),
                u && null != d && "" !== d && (c.color = d),
                (0, n.jsxs)(eE.$T, {
                    color: eE.Hv[t],
                    style: Object.keys(c).length > 0 ? c : null,
                    children: [
                        l,
                        "cta" === a || "ctaWithSecondary" === a
                            ? (0, n.jsx)(eE.Z_, { noticeType: eD, minor: i, children: o })
                            : null,
                        "ctaWithSecondary" === a ? (0, n.jsx)(eE.zr, { minor: i, children: "Maybe later" }) : null,
                        "link" === a
                            ? (0, n.jsx)(eE.eC, { noticeType: eD, href: "https://support.discord.com", children: o })
                            : null,
                        r ? (0, n.jsx)(eE.PM, { noticeType: eD, onClick: () => {} }) : null,
                    ],
                })
            );
        },
        controls: {
            color: {
                label: "Color",
                type: "select",
                defaultValue: "BRAND",
                options: eI.map((e) => ({ label: eR(e), value: e })),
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
var eT = t(205513);
let eB = {
    title: "Slider",
    stories: [
        {
            id: "slider",
            name: "Slider",
            component: function (e) {
                let {
                        minValue: l,
                        maxValue: t,
                        initialValue: a,
                        markerCount: o,
                        stickToMarkers: i,
                        disabled: r,
                        equidistant: s,
                        label: d,
                        description: u,
                    } = e,
                    c = o > 0 ? Array.from({ length: o }, (e, a) => Math.floor(l + (a / (o - 1)) * (t - l))) : void 0;
                return (0, n.jsx)(
                    eT.G,
                    {
                        label: d,
                        description: u,
                        layout: "horizontal-responsive",
                        minValue: l,
                        maxValue: t,
                        initialValue: a,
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
var eN = t(682163),
    eP = t(71393),
    eL = t(342952),
    eO = t(692617);
let eF = {
        id: "stacked-avatars",
        name: "StackedAvatars",
        component: function (e) {
            let { size: l = _._3.SIZE_24, maxUsers: t = 3, hideOverflowCount: a = !1 } = e,
                { users: o } = (0, O.cf)([F.default], () => ({
                    users: Object.values(F.default.getUsers()).slice(0, 10),
                }));
            return 0 === o.length ? null : (0, n.jsx)(eL.I, { users: o, maxUsers: t, size: l, hideOverflowCount: a });
        },
        controls: {
            size: {
                type: "select",
                label: "Size",
                defaultValue: _._3.SIZE_24,
                options: [
                    { label: "SIZE_16", value: _._3.SIZE_16 },
                    { label: "SIZE_20", value: _._3.SIZE_20 },
                    { label: "SIZE_24", value: _._3.SIZE_24 },
                ],
            },
            maxUsers: { type: "number", label: "Max Users", defaultValue: 3, minValue: 1 },
            hideOverflowCount: { type: "boolean", label: "Hide Overflow Count", defaultValue: !1 },
        },
    },
    ez = {
        id: "stacked-guild-icons",
        name: "StackedGuildIcons",
        component: function (e) {
            let {
                    size: l = eN.Ay.Sizes.SMALLER,
                    maxGuilds: t = 3,
                    hideOverflowCount: a = !1,
                    disableGuildNameTooltip: o = !1,
                } = e,
                { guilds: i } = (0, O.cf)([eP.A], () => ({ guilds: eP.A.getGuildsArray().slice(0, 10) }));
            return 0 === i.length
                ? null
                : (0, n.jsx)(eO.A, {
                      guilds: i,
                      maxGuilds: t,
                      size: l,
                      hideOverflowCount: a,
                      disableGuildNameTooltip: o,
                  });
        },
        controls: {
            size: {
                type: "select",
                label: "Size",
                defaultValue: eN.Ay.Sizes.SMALLER,
                options: [
                    { label: "SMOL", value: eN.Ay.Sizes.SMOL },
                    { label: "MINI", value: eN.Ay.Sizes.MINI },
                    { label: "SMALLER", value: eN.Ay.Sizes.SMALLER },
                ],
            },
            maxGuilds: { type: "number", label: "Max Guilds", defaultValue: 3, minValue: 1 },
            hideOverflowCount: { type: "boolean", label: "Hide Overflow Count", defaultValue: !1 },
            disableGuildNameTooltip: { type: "boolean", label: "Disable Guild Name Tooltip", defaultValue: !1 },
        },
    };
var e$ = t(761508);
let e_ = {
    title: "TabBar",
    stories: [
        {
            id: "tabbar",
            name: "TabBar",
            component: function (e) {
                let { look: l, type: t, tabCount: a } = e,
                    [i, r] = o.useState("tab1"),
                    s = Array.from({ length: a }, (e, l) => ({ id: `tab${l + 1}`, name: `Tab ${l + 1}` }));
                return (0, n.jsx)(e$.V, {
                    type: t,
                    look: l,
                    selectedItem: i,
                    onItemSelect: r,
                    children: s.map((e) => (0, n.jsx)(e$.V.Item, { id: e.id, children: e.name }, e.id)),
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
var eG = t(444550),
    eW = t(843282);
let eq = [
        { value: "red", label: "Red" },
        { value: "green", label: "Green" },
        { value: "blue", label: "Blue" },
        { value: "yellow", label: "Yellow" },
        { value: "purple", label: "Purple" },
        { value: "orange", label: "Orange" },
        { value: "pink", label: "Pink" },
        { value: "brown", label: "Brown" },
    ],
    eH = {
        id: "select",
        name: "Select",
        component: function (e) {
            let {
                    label: l,
                    description: t,
                    isDisabled: a,
                    isProcessing: i,
                    placeholder: r,
                    maxVisibleItems: s,
                    clearable: d,
                    closeOnSelect: u,
                    popoutPosition: c,
                    variant: p,
                } = e,
                [b, m] = o.useState("blue");
            return (0, n.jsx)(eW.Te, {
                variant: p,
                label: l,
                description: t,
                value: b,
                onChange: m,
                options: eq,
                placeholder: r,
                isDisabled: a,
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
    eU = {
        id: "searchable-select",
        name: "Searchable Select",
        component: function (e) {
            let {
                    placeholder: l,
                    isDisabled: t,
                    isProcessing: a,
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
                    (0, n.jsx)(eG.p, {
                        ...u,
                        value: p,
                        onChange: b,
                        options: eq,
                        placeholder: l,
                        isDisabled: t,
                        isProcessing: a,
                        clearable: i,
                        clearQueryOnSelect: s,
                        filter: d,
                    }),
                    (0, n.jsx)(eG.p, {
                        ...u,
                        multi: !0,
                        value: m,
                        onChange: h,
                        options: eq,
                        placeholder: l,
                        isDisabled: t,
                        isProcessing: a,
                        clearable: i,
                        closeOnSelect: r,
                        clearQueryOnSelect: s,
                        filter: d,
                    }),
                ],
            });
        },
        controls: {
            ...eH.controls,
            placeholder: { type: "text", label: "Placeholder", defaultValue: "Search for a color" },
            isDisabled: { type: "boolean", label: "Disabled", defaultValue: !1 },
            isProcessing: { type: "boolean", label: "Processing", defaultValue: !1 },
            clearable: { type: "boolean", label: "Clearable", defaultValue: !0 },
            closeOnSelect: { type: "boolean", label: "Close On Select", defaultValue: !0 },
            clearQueryOnSelect: { type: "boolean", label: "Clear Query On Select", defaultValue: !1 },
            filter: { type: "boolean", label: "Filter", defaultValue: !0 },
        },
    };
var eK = t(95477),
    eX = t(582306),
    eZ = t(201895);
let eY = [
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
            { title: "Select", stories: [eH, eU] },
            eB,
            e_,
            { title: "Avatar", stories: [G] },
            {
                title: "Badges",
                stories: [
                    et,
                    ea,
                    {
                        name: "All Badges",
                        id: "badges-all",
                        component: function () {
                            return (0, n.jsx)(c.B, {
                                gap: 16,
                                children: Y.map((e) => {
                                    let l = W.EG[e],
                                        t = Q.find((l) => l.value === e)?.label ?? e;
                                    return (0, n.jsxs)(
                                        c.B,
                                        {
                                            gap: 8,
                                            children: [
                                                (0, n.jsx)(Z.D, { variant: "heading-xs/semibold", children: t }),
                                                (0, n.jsxs)(c.B, {
                                                    direction: "horizontal",
                                                    gap: 8,
                                                    align: "center",
                                                    children: [
                                                        en.map((e) => (0, n.jsx)(W.hV, { count: e, shape: l }, e)),
                                                        (0, n.jsx)(W.fk, {
                                                            icon: q.BellIcon,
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
                                    let { lightness: l, variants: t } = e;
                                    return (0, n.jsxs)(
                                        "div",
                                        {
                                            className: ei.uW,
                                            children: [
                                                (0, n.jsx)("h3", { className: ei.Gf, children: l }),
                                                (0, n.jsx)("div", {
                                                    className: ei.f2,
                                                    children: t.map((e) =>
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
                    eA,
                    {
                        name: "All Colors",
                        id: "notice-colors",
                        component: function (e) {
                            let { message: l } = e;
                            return (0, n.jsx)(c.B, {
                                gap: 8,
                                children: eI.map((e) =>
                                    (0, n.jsx)(eE.$T, { color: eE.Hv[e], children: `${eR(e)}: ${l}` }, e),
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
                            let { disabled: l, placeholder: t } = e,
                                [a, i] = o.useState(void 0),
                                [r, s] = o.useState(void 0),
                                [d, u] = o.useState(void 0);
                            return (0, n.jsxs)(c.B, {
                                gap: 8,
                                children: [
                                    (0, n.jsx)(eW.Te, {
                                        value: a,
                                        onChange: i,
                                        options: eY,
                                        placeholder: t,
                                        isDisabled: l,
                                    }),
                                    (0, n.jsx)(eK.k, { placeholder: t, disabled: l }),
                                    (0, n.jsx)(eG.p, {
                                        value: a,
                                        onChange: i,
                                        options: eY,
                                        placeholder: t,
                                        isDisabled: l,
                                    }),
                                    (0, n.jsx)(eX.J, { onSelect: s, value: r, disabled: l }),
                                    (0, n.jsx)(eZ.c, { onChange: u, value: d, disabled: l }),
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
            { title: "Stacked Avatars", stories: [eF] },
            { title: "Stacked Guild Icons", stories: [ez] },
        ],
    };
var eJ = t(825860),
    e0 = t(175841),
    e1 = t(406810),
    e2 = t(278416),
    e4 = t(260981),
    e3 = t(540418),
    e5 = t(907085),
    e6 = t(179820),
    e8 = t(805251);
let e9 = {
        none: void 0,
        CircleCheckIcon: t(628284).CircleCheckIcon,
        StarIcon: H.StarIcon,
        FireIcon: eJ.FireIcon,
        SparklesIcon: e0.SparklesIcon,
        ClockIcon: e1.ClockIcon,
    },
    e7 = {
        none: void 0,
        StarIcon: H.StarIcon,
        FireIcon: eJ.FireIcon,
        SparklesIcon: e0.SparklesIcon,
        ClockIcon: e1.ClockIcon,
        LockIcon: K.LockIcon,
        TagIcon: e2.TagIcon,
        ExperimentalCommonIcon: e4.ExperimentalCommonIcon,
        ExperimentalRareIcon: e3.ExperimentalRareIcon,
        ExperimentalEpicIcon: e5.ExperimentalEpicIcon,
        ExperimentalMythicIcon: e6.ExperimentalMythicIcon,
    },
    le = {
        title: "Badges",
        stories: [
            {
                name: "Badge",
                id: "badge",
                component: function (e) {
                    let { type: l, customText: t, variant: a, iconName: o } = e,
                        i = null != o && "" !== o && "none" !== o ? e7[o] : void 0;
                    return (0, n.jsx)(e8.E, {
                        type: "custom" === l && null != t && "" !== t ? { text: t } : l,
                        variant: a,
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
                    let { text: l, variant: t, iconName: a } = e,
                        o = "" !== a && "none" !== a ? e9[a] : void 0;
                    return (0, n.jsx)(eo.v, { text: l, variant: t, icon: o });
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
var ll = t(408278),
    lt = t(111159),
    la = t(876798),
    ln = t(831544),
    lo = t(83107),
    li = t(123292),
    lr = t(825484),
    ls = t(171891);
function ld(e) {
    let { pressed: l, ...t } = e;
    return (0, n.jsx)(ls.S, {
        ...t,
        "data-mana-component": "toggle-button",
        role: "button",
        "aria-pressed": l,
        variant: "togglebutton",
    });
}
var lu = t(523505);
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
                return (0, n.jsx)(ll.K, { ...e, icon: lt.ClydeIcon, "aria-label": "Clyde" });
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
                let { disabled: l, size: t, text: a } = e,
                    [i, r] = o.useState(!1);
                return (0, n.jsx)(ld, { text: a, size: t, disabled: l, pressed: i, onClick: () => r(!i) });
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
                let { swapIcon: l, ...t } = e,
                    [a, i] = o.useState(!1),
                    r = (0, n.jsx)(la.k, {
                        ...t,
                        icon: ln.MicrophoneIcon,
                        selectedIcon: l ? lo.MicrophoneSlashIcon : void 0,
                        pressed: a,
                        "aria-label": "Mute",
                        onClick: () => i((e) => !e),
                    });
                return "overlay" === t.variant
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
var lp = t(148149),
    lb = t(771871),
    lm = t(143129);
function lh() {
    return (0, n.jsxs)(c.B, {
        gap: 16,
        padding: { top: 16 },
        children: [
            (0, n.jsx)(eK.k, { label: "Display Name", placeholder: "Jane Doe" }),
            (0, n.jsx)(eK.k, { label: "Email", type: "email", placeholder: "jane@example.com" }),
            (0, n.jsx)(c.B, {
                direction: "horizontal",
                children: (0, n.jsx)(p.$, { text: "Save Changes", variant: "secondary", size: "sm" }),
            }),
        ],
    });
}
function lf() {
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
function lx() {
    let [e, l] = o.useState(!0),
        [t, a] = o.useState(!1);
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
                checked: t,
                onChange: a,
            }),
        ],
    });
}
let ly = [
        { id: "account", label: "Account", icon: lt.ClydeIcon, panel: () => (0, n.jsx)(lh, {}) },
        { id: "notifications", label: "Notifications", count: 10, panel: () => (0, n.jsx)(lf, {}) },
        { id: "privacy", label: "Privacy", panel: () => (0, n.jsx)(lx, {}) },
    ],
    lg = {
        title: "Tabs",
        stories: [
            {
                name: "Tabs",
                id: "tabs",
                component: function (e) {
                    let { variant: l, showCounts: t, disabled: a, keyboardActivation: i, panelAnimation: r } = e,
                        [s, d] = o.useState("account"),
                        u = t ? ly : ly.map((e) => ({ ...e, count: void 0 }));
                    return (0, n.jsx)(lp.t, {
                        "aria-label": "User settings",
                        items: u,
                        selectedId: s,
                        onChange: d,
                        variant: l,
                        disabled: a,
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
var lv = t(70254),
    lC = t(840140),
    lj = t(184705),
    lw = t(720341),
    lS = t(683071);
let lV = (0, t(400845).Ay)({
    kind: "user",
    name: "2025-10-mana-date-inputs",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
function lk(e) {
    return lV.useConfig({ location: e }).enabled;
}
let lE = {
    title: "Calendar",
    stories: [
        {
            id: "calendar",
            name: "Calendar",
            component: function (e) {
                let { disabled: l, readOnly: t, showMinMax: a } = e,
                    [i, r] = o.useState((0, lv.Ec)((0, lv.Xj)())),
                    s = o.useCallback((e) => {
                        r(e);
                    }, []),
                    u = o.useCallback(() => {
                        r(null);
                    }, []),
                    b = o.useCallback(() => {
                        r((0, lv.Ec)((0, lv.Xj)()));
                    }, []),
                    m = o.useCallback(() => {
                        r((0, lC._U)("2024-12-25"));
                    }, []);
                return lk("CalendarStory")
                    ? (0, n.jsxs)(c.B, {
                          direction: "vertical",
                          gap: "md",
                          children: [
                              (0, n.jsx)(lw.V, {
                                  value: i,
                                  onChange: s,
                                  disabled: l,
                                  readOnly: t,
                                  minValue: a ? (0, lC._U)("2024-01-01") : void 0,
                                  maxValue: a ? (0, lC._U)("2024-12-31") : void 0,
                                  "aria-label": "Select a date",
                              }),
                              (0, n.jsxs)(d.E, {
                                  variant: "body-sm/normal",
                                  children: [
                                      "Selected date: ",
                                      null != i ? (0, lj.default)(i.toDate((0, lv.Xj)()), "MMMM d, yyyy") : "None",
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
                                          disabled: l || t,
                                      }),
                                      (0, n.jsx)(p.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: "Set Today",
                                          onClick: b,
                                          disabled: l || t,
                                      }),
                                      (0, n.jsx)(p.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: "Set Dec 25",
                                          onClick: m,
                                          disabled: l || t,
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
var lM = t(885574),
    lI = t(150934);
let lR = {
    title: "Checkbox",
    stories: [
        {
            id: "checkbox",
            name: "Checkbox",
            component: function (e) {
                let { label: l, description: t, disabled: a, labelType: i, showIcons: r } = e,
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
                        (0, n.jsx)(lI.S, {
                            checked: s,
                            onChange: (e) => u(e),
                            disabled: a,
                            label: l,
                            description: null != t || "" === t ? t : void 0,
                            value: "checkbox-value",
                            labelType: i,
                            leadingIcon: r ? lM.CircleInformationIcon : void 0,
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
                                    disabled: a,
                                }),
                                (0, n.jsx)(p.$, {
                                    variant: "secondary",
                                    size: "sm",
                                    text: "Uncheck",
                                    onClick: m,
                                    disabled: a,
                                }),
                                (0, n.jsx)(p.$, {
                                    variant: "primary",
                                    size: "sm",
                                    text: "Toggle",
                                    onClick: h,
                                    disabled: a,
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
var lD = t(167417);
let lA = {
    title: "CheckboxGroup",
    stories: [
        {
            id: "checkboxgroup",
            name: "CheckboxGroup",
            component: function (e) {
                let {
                        disabled: l,
                        optionCount: t,
                        label: a,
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
                                    leadingIcon: s ? lM.CircleInformationIcon : void 0,
                                    disabled: !u && void 0,
                                },
                                {
                                    label: null != i ? `${i} 2` : "Option 2",
                                    value: "option2",
                                    description: null == r || "" === r ? void 0 : r,
                                    leadingIcon: s ? lM.CircleInformationIcon : void 0,
                                    disabled: !!u || void 0,
                                },
                                {
                                    label: null != i ? `${i} 3` : "Option 3",
                                    value: "option3",
                                    description: null == r || "" === r ? void 0 : r,
                                    leadingIcon: s ? lM.CircleInformationIcon : void 0,
                                    disabled: !u && void 0,
                                },
                                {
                                    label: null != i ? `${i} 4` : "Option 4",
                                    value: "option4",
                                    description: null == r || "" === r ? void 0 : r,
                                    leadingIcon: s ? lM.CircleInformationIcon : void 0,
                                    disabled: !!u || void 0,
                                },
                                {
                                    label: null != i ? `${i} 5` : "Option 5",
                                    value: "option5",
                                    description: null == r || "" === r ? void 0 : r,
                                    leadingIcon: s ? lM.CircleInformationIcon : void 0,
                                    disabled: !u && void 0,
                                },
                            ].slice(0, Math.max(1, Math.min(5, t))),
                        [t, i, r, s, u],
                    ),
                    f = o.useCallback((e) => {
                        m(e);
                    }, []),
                    x = o.useCallback(() => {
                        m(h.map((e) => e.value));
                    }, [h]),
                    y = o.useCallback(() => {
                        m([]);
                    }, []),
                    g = o.useCallback(() => {
                        h.length > 0 && m([h[0].value]);
                    }, [h]);
                return (0, n.jsxs)(c.B, {
                    direction: "vertical",
                    gap: "md",
                    children: [
                        (0, n.jsx)(lD.$, { selectedValues: b, label: a, onChange: f, options: h, disabled: l }),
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
                                    onClick: x,
                                    disabled: l || 0 === h.length,
                                }),
                                (0, n.jsx)(p.$, {
                                    variant: "secondary",
                                    size: "sm",
                                    text: "Select First",
                                    onClick: g,
                                    disabled: l || 0 === h.length,
                                }),
                                (0, n.jsx)(p.$, {
                                    variant: "primary",
                                    size: "sm",
                                    text: "Clear All",
                                    onClick: y,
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
t(321073);
var lT = t(150396),
    lB = t(317097);
let lN = [
        "#1ABC9C",
        "#2ECC71",
        "#3498DB",
        "#9B59B6",
        "#E91E63",
        "#F1C40F",
        "#E67E22",
        "#E74C3C",
        "#95A5A6",
        "#607D8B",
        "#11806A",
        "#1F8B4C",
        "#206694",
        "#71368A",
        "#AD1457",
        "#C27C0E",
        "#A84300",
        "#992D22",
        "#979C9F",
        "#546E7A",
    ],
    lP = { sm: 24, md: 28 },
    lL = { sm: 6, md: 8 },
    lO = "default",
    lF = "#5865F2";
function lz(e) {
    try {
        return (0, lT.H0)(e).toString("hex");
    } catch {
        return null;
    }
}
function l$(e) {
    let l = new Set(),
        t = [];
    for (let a of e) {
        let e = lz("string" == typeof a ? a : a.value);
        null == e || l.has(e) || (l.add(e), t.push({ value: e, name: "string" == typeof a ? void 0 : a.name }));
    }
    return t;
}
function l_(e, l) {
    try {
        return (0, lT.H0)(e).getColorName(l);
    } catch {
        return e;
    }
}
function lG(e) {
    return e > 0.3 ? "dark" : "light";
}
function lW(e) {
    let [l, t, a] = (0, lB.WI)((0, lB.LX)(e));
    return (0, lB.J1)(l, t, a);
}
function lq(e) {
    if (e.length < 2 || e.length > 6) return null;
    let l = [];
    for (let t of e) {
        let e = lz(t);
        if (null == e) return null;
        l.push(e);
    }
    return l;
}
function lH(e) {
    return e.join(",");
}
function lU(e, l) {
    return `linear-gradient(${l}deg, ${e.join(", ")})`;
}
function lK(e, l, t) {
    return null == e ? 24 : (e - (l - 1) * t) / l;
}
function lX(e) {
    let { presetCount: l, leadingCount: t, hasStopBar: a, rows: n, size: o, availableWidth: i } = e,
        r = "fill" === o ? 8 : lL[o],
        s = (function (e) {
            let { presetCount: l, leadingTracks: t, rows: a, availableWidth: n, trackSize: o, gap: i } = e,
                r = Math.max(l, 1),
                s = "auto" === a ? 1 : Math.min(Math.max(Math.floor(a), 1), r);
            if ("auto" === a)
                for (
                    ;
                    s < r &&
                    !(function (e) {
                        let l = t + e;
                        return null == n || ("fill" === o ? lK(n, l, i) >= 24 : l * o + (l - 1) * i <= n);
                    })(Math.ceil(r / s));
                )
                    s++;
            let d = Math.ceil(r / s),
                u = Math.ceil(r / d);
            return {
                rows: u,
                presetColumns: 0 === l ? 0 : d,
                leadingRows: Math.min(u, 2),
                trackSize: "fill" === o ? Math.max(24, Math.min(32, Math.floor(lK(n, t + d, i)))) : o,
            };
        })({
            presetCount: l,
            leadingTracks: 2 * t + 5 * !!a,
            rows: n,
            availableWidth: i,
            trackSize: "fill" === o ? "fill" : lP[o],
            gap: r,
        });
    return { ...s, columns: s.presetColumns + 2 * t, gap: r, stopBarWidth: a ? 5 * s.trackSize + 4 * r : 0 };
}
function lZ(e, l, t) {
    let a = Array.from({ length: l }, (l, t) => ({ row: 1, column: 2 * t + 1, rowSpan: e.leadingRows, columnSpan: 2 })),
        n = 2 * l;
    return {
        leading: a,
        presets: Array.from({ length: t }, (l, t) => ({
            row: Math.floor(t / e.presetColumns) + 1,
            column: (t % e.presetColumns) + 1 + n,
        })),
    };
}
function lY() {
    for (var e = arguments.length, l = Array(e), t = 0; t < e; t++) l[t] = arguments[t];
    let a = l.filter((e) => null != e && "" !== e);
    return a.length > 0 ? a.join(" ") : void 0;
}
var lQ = t(912295),
    lJ = t(372177),
    l0 = t(452027),
    l1 = t(335069),
    l2 = t(814147),
    l4 = t(386316),
    l3 = t(435359),
    l5 = t(714385),
    l6 = t(866665),
    l8 = t(116711);
let l9 = {
    COLOR_PICKER_DEFAULT: "Default",
    COLOR_PICKER_CUSTOM_COLOR: "Custom color",
    COLOR_PICKER_EYEDROPPER: "Pick a color from your screen",
    COLOR_PICKER_RECENT_COLORS: "Recent colors",
    COLOR_PICKER_RECENT_COLORS_EMPTY: "Custom colors you use will show up here.",
    COLOR_PICKER_GRADIENT_STOPS: "Custom gradient stops",
    COLOR_PICKER_ADD_GRADIENT_STOP: "Add stop",
    COLOR_PICKER_REMOVE_GRADIENT_STOP: "Remove stop",
    COLOR_PICKER_GRADIENT_STOP: (e, l) => `Edit stop ${e} of ${l}`,
    COLOR_PICKER_HEX: "Hex",
    COLOR_PICKER_COLOR_NAME: () => null,
};
function l7() {
    let { i18n: e } = (0, l8.G9)();
    return o.useMemo(() => {
        let l = { ...l9 };
        for (let t of Object.keys(l9)) {
            let a = e[t];
            null != a && Object.assign(l, { [t]: a });
        }
        return l;
    }, [e]);
}
var te = t(655214),
    tl = t(820081),
    tt = t(386791);
function ta(e) {
    let {
            id: l,
            tiles: t,
            columns: a,
            swatchSize: o,
            gap: i,
            selectedKey: s,
            onSelect: d,
            onCustomPress: u,
            customTileRef: c,
            customActive: p = !1,
            disabled: b = !1,
            "aria-label": m,
            "aria-labelledby": h,
            "aria-describedby": f,
        } = e,
        x = {
            "--custom-color-picker-columns": a,
            "--custom-color-picker-swatch-size": `${o}px`,
            "--custom-color-picker-gap": `${i}px`,
        };
    return (0, n.jsx)(te.qF, {
        id: l,
        layout: "grid",
        selectionMode: "single",
        disallowEmptySelection: !0,
        selectedKeys: null != s ? [s] : [],
        onSelectionChange: function (e) {
            if ("all" === e) return;
            let [l] = e;
            null != l && d(String(l));
        },
        disabledKeys: b ? t.map((e) => e.key) : void 0,
        "aria-label": m,
        "aria-labelledby": h,
        "aria-describedby": f,
        className: tt.Vg,
        style: x,
        children: t.map((e) => {
            let l = e.rowSpan ?? 1,
                t = e.columnSpan ?? 1,
                a = Math.min(l, t) * o + (Math.min(l, t) - 1) * i;
            return (0, n.jsx)(
                te.nh,
                {
                    id: e.key,
                    textValue: e.name,
                    "aria-label": e.name,
                    ref: "custom" === e.kind ? c : void 0,
                    onPress: "custom" === e.kind ? u : void 0,
                    className: r()(tt.nf, { [tt.QT]: a >= 40, [tt.Xg]: "custom" === e.kind && p }),
                    style:
                        null != e.row && null != e.column
                            ? { gridRow: `${e.row} / span ${l}`, gridColumn: `${e.column} / span ${t}` }
                            : void 0,
                    children: (l) => {
                        let { isSelected: t, isFocusVisible: o } = l;
                        return (0, n.jsx)(tn, { tile: e, isSelected: t, isLarge: a >= 40, showTooltip: o });
                    },
                },
                e.key,
            );
        }),
    });
}
function tn(e) {
    var l;
    let { tile: t, isSelected: a, isLarge: o, showTooltip: i } = e,
        s =
            null != t.colors
                ? lG((l = t.colors).reduce((e, l) => e + lW(l), 0) / Math.max(l.length, 1))
                : null != t.color
                  ? lG(lW(t.color))
                  : null,
        d = o ? 22 : 18,
        u = "custom" === t.kind && null != t.color;
    return (0, n.jsx)(l6.m, {
        text: t.name,
        position: "top",
        ariaHidden: !0,
        forceOpen: i,
        children: (0, n.jsxs)("span", {
            className: r()(tt.Og, {
                [tt.zO]: null == t.color && null == t.colors,
                [tt.PK]: "light" === s,
                [tt.$f]: "dark" === s,
            }),
            style:
                null != t.colors
                    ? { background: lU(t.colors, 135) }
                    : null != t.color
                      ? { backgroundColor: t.color }
                      : void 0,
            children: [
                a
                    ? (0, n.jsx)(tl.CheckmarkSmallBoldIcon, {
                          size: "custom",
                          width: d,
                          height: d,
                          color: "currentColor",
                      })
                    : null,
                "custom" !== t.kind || u
                    ? null
                    : (0, n.jsx)(ef.PencilIcon, {
                          size: "custom",
                          width: o ? 20 : 16,
                          height: o ? 20 : 16,
                          color: "currentColor",
                      }),
                u
                    ? (0, n.jsx)(ef.PencilIcon, {
                          size: "custom",
                          width: 12,
                          height: 12,
                          color: "currentColor",
                          className: tt.DR,
                      })
                    : null,
            ],
        }),
    });
}
var to = t(677654);
function ti() {
    let e = l7(),
        { locale: l } = (0, to.Y)(),
        t = e.COLOR_PICKER_COLOR_NAME;
    return o.useCallback((e) => t(e) ?? l_(e, l), [t, l]);
}
function tr(e) {
    let {
            value: l,
            presets: t,
            defaultColor: a,
            defaultLabel: n,
            showCustom: i,
            customColor: r,
            rows: s,
            size: d,
            availableWidth: u,
        } = e,
        c = l7(),
        p = ti(),
        b = null != a || null != n;
    return o.useMemo(() => {
        let e = [];
        (b && e.push({ key: lO, kind: "default", color: null != a ? lz(a) : null, name: n ?? c.COLOR_PICKER_DEFAULT }),
            i &&
                e.push({
                    key: "custom",
                    kind: "custom",
                    color: r,
                    name: null != r ? `${c.COLOR_PICKER_CUSTOM_COLOR}, ${r}` : c.COLOR_PICKER_CUSTOM_COLOR,
                }));
        let o = lX({
                presetCount: t.length,
                leadingCount: e.length,
                hasStopBar: !1,
                rows: s,
                size: d,
                availableWidth: u,
            }),
            m = lZ(o, e.length, t.length),
            h = [
                ...e.map((e, l) => ({ ...e, ...m.leading[l] })),
                ...t.map((e, l) => ({
                    key: e.value,
                    kind: "color",
                    color: e.value,
                    name: e.name ?? p(e.value),
                    ...m.presets[l],
                })),
            ];
        return (
            h.sort((e, l) => {
                var t, a;
                return (
                    (t = { row: e.row ?? 0, column: e.column ?? 0 }),
                    (a = { row: l.row ?? 0, column: l.column ?? 0 }),
                    t.row !== a.row ? t.row - a.row : t.column - a.column
                );
            }),
            {
                tiles: h,
                layout: o,
                selectedKey: (function (e, l, t) {
                    let { hasDefault: a, hasCustom: n } = t;
                    if (null == e) return a ? lO : null;
                    let o = lz(e);
                    return null == o ? null : l.some((e) => e.value === o) ? o : n ? "custom" : null;
                })(l, t, { hasDefault: b, hasCustom: i }),
            }
        );
    }, [b, i, a, n, r, t, s, u, d, l, p, c.COLOR_PICKER_DEFAULT, c.COLOR_PICKER_CUSTOM_COLOR]);
}
function ts(e, l) {
    let [t, a] = o.useState(null);
    return (
        o.useLayoutEffect(() => {
            let t = e.current;
            if (!l || null == t) return;
            let n = (e) => a(e > 0 ? e : null);
            if ((n(t.clientWidth), "u" < typeof ResizeObserver)) return;
            let o = new ResizeObserver((e) => {
                let [l] = e;
                n(l.contentRect.width);
            });
            return (o.observe(t), () => o.disconnect());
        }, [e, l]),
        t
    );
}
function td() {
    return !("u" < typeof window) && "EyeDropper" in window ? window.EyeDropper : null;
}
function tu() {
    return () => {};
}
function tc(e) {
    return (0, lT.H0)(e).toFormat("hsb");
}
let tp = /[^0-9a-f]/gi,
    tb = new Set([3, 6]),
    tm = /^[0-9a-f]+$/i;
function th(e) {
    let {
            value: l,
            onChange: t,
            onChangeEnd: a,
            defaultColor: i,
            recentColors: s,
            onRecentColorsChange: u,
            showEyeDropper: p = !0,
            disabled: b = !1,
            "aria-label": m,
            "aria-labelledby": h,
            excludedRecentColors: f,
            className: x,
        } = e,
        y = l7(),
        g = ti(),
        v = o.useId(),
        C = lz(l ?? i ?? lF) ?? lz(i ?? lF) ?? lF,
        [j, w] = o.useState(() => tc(C)),
        [S, V] = o.useState(C);
    S !== C && (V(C), j.toString("hex") !== C && w(tc(C)));
    let k = o.useRef(null),
        E = o.useRef({ recentColors: s, onRecentColorsChange: u, excludedRecentColors: f });
    o.useEffect(() => {
        E.current = { recentColors: s, onRecentColorsChange: u, excludedRecentColors: f };
    });
    let M = o.useCallback(() => {
        let e = k.current;
        k.current = null;
        let l = E.current;
        if (null == e || null == l.recentColors || null == l.onRecentColorsChange) return;
        let t = (function (e, l) {
                let t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
                    a = lz(l),
                    n = [];
                for (let l of e) {
                    let e = lz(l);
                    null == e || e === a || n.includes(e) || n.push(e);
                }
                return (null == a || t.some((e) => lz(e) === a) ? n : [a, ...n]).slice(0, 5);
            })(l.recentColors, e, l.excludedRecentColors),
            a = l.recentColors.map(lz);
        (t.length !== a.length || t.some((e, l) => e !== a[l])) && l.onRecentColorsChange(t);
    }, []);
    function I(e) {
        w(e);
        let l = e.toString("hex");
        ((k.current = l), t(l));
    }
    function R(e, l) {
        let t = e.toString("hex");
        ((k.current = t), a?.(t, l));
    }
    function D(e, l) {
        let t = tc(e);
        (I(t), R(t, l));
    }
    o.useEffect(() => M, [M]);
    let A = j.toString("hex"),
        [T, B] = o.useState(A.slice(1)),
        [N, P] = o.useState(!1),
        [L, O] = o.useState(A),
        [F, z] = o.useState(b),
        [$, _] = o.useState(l);
    function G() {
        (B(A.slice(1)), P(!1));
    }
    function W(e) {
        let { revertInvalid: t, fieldDisabled: a = !1 } = e;
        if (b || a) return void G();
        let n = tb.has(T.length) ? lz(`#${T}`) : null;
        null != n && (n !== A || (null == l && N)) ? (B(n.slice(1)), P(!1), D(n, "hex")) : (null != n || t) && G();
    }
    (L !== A || F !== b || $ !== l) && (O(A), z(b), _(l), G());
    let q = o.useSyncExternalStore(
            tu,
            () => null != td(),
            () => !1,
        ),
        H = p && q ? td() : null,
        U = o.useRef(!b),
        K = o.useRef(D);
    (o.useLayoutEffect(() => {
        K.current = D;
    }),
        o.useLayoutEffect(
            () => (
                (U.current = !b),
                () => {
                    U.current = !1;
                }
            ),
            [b],
        ));
    let X = o.useRef(!1),
        Z = o.useMemo(() => {
            let e = [];
            for (let l of s ?? []) {
                let t = lz(l);
                null == t ||
                    e.some((e) => e.key === t) ||
                    e.push({ key: t, kind: "color", color: t, name: `${g(t)}, ${t}` });
            }
            return e.slice(0, 5);
        }, [s, g]),
        Y = null != l && Z.some((e) => e.key === A) ? A : null;
    return (0, n.jsxs)(c.B, {
        gap: 12,
        fullWidth: !1,
        className: r()(tt.EN, x),
        role: "group",
        "aria-label": m,
        "aria-labelledby": h,
        onBlur: function (e) {
            let l = e.relatedTarget;
            if (l instanceof Node) {
                e.currentTarget.contains(l) || M();
                return;
            }
            !X.current && document.hasFocus() && M();
        },
        onMouseDown: function (e) {
            ((X.current = !0),
                setTimeout(() => {
                    X.current = !1;
                }));
            let l = e.target instanceof Element ? e.target.closest("input, button, [tabindex]") : null;
            (null != l && e.currentTarget.contains(l)) || e.preventDefault();
        },
        "data-mana-component": "color-editor",
        children: [
            (0, n.jsx)(l1.hs, {
                value: j,
                onChange: I,
                onChangeEnd: (e) => R(e, "area"),
                colorSpace: "hsb",
                xChannel: "saturation",
                yChannel: "brightness",
                isDisabled: b,
                className: tt.Wc,
                children: (0, n.jsx)(l2.a, { className: tt.FF }),
            }),
            (0, n.jsx)(l4.tw, {
                value: j,
                onChange: I,
                onChangeEnd: (e) => R(e, "hue"),
                colorSpace: "hsb",
                channel: "hue",
                isDisabled: b,
                className: tt.kn,
                children: (0, n.jsx)(l3.hB, {
                    className: tt.Oe,
                    style: (e) => {
                        let { defaultStyle: l } = e;
                        return { ...l, background: void 0, "--custom-color-picker-hue-track": l.background };
                    },
                    children: (0, n.jsx)(l2.a, { className: r()(tt.FF, tt.z6) }),
                }),
            }),
            (0, n.jsxs)(c.B, {
                direction: "horizontal",
                align: "center",
                gap: 8,
                children: [
                    (0, n.jsx)("div", {
                        className: tt.Es,
                        children: (0, n.jsx)(eK.k, {
                            "aria-label": y.COLOR_PICKER_HEX,
                            leading: "#",
                            value: T,
                            onChange: function (e) {
                                let l = e.replace(tp, "");
                                l.length <= 6 && l !== T && (B(l), P(!0));
                            },
                            onKeyDown: function (e) {
                                "Enter" === e.key && (e.preventDefault(), W({ revertInvalid: !1 }));
                            },
                            onPaste: function (e) {
                                let l = e.clipboardData.getData("text").trim().replace(/^#/, "");
                                tb.has(l.length) && tm.test(l) && (e.preventDefault(), B(l), P(!0));
                            },
                            onBlur: (e) => W({ revertInvalid: !0, fieldDisabled: e.currentTarget.disabled }),
                            maxLength: 7,
                            disabled: b,
                            spellCheck: !1,
                            autoComplete: "off",
                            fullWidth: !0,
                        }),
                    }),
                    null != H
                        ? (0, n.jsx)(l6.m, {
                              text: y.COLOR_PICKER_EYEDROPPER,
                              ariaHidden: !0,
                              children: (0, n.jsx)(ll.K, {
                                  variant: "secondary",
                                  size: "md",
                                  icon: l5.EyeDropperIcon,
                                  "aria-label": y.COLOR_PICKER_EYEDROPPER,
                                  disabled: b,
                                  onClick: async function () {
                                      let e;
                                      if (null == H) return;
                                      try {
                                          ({ sRGBHex: e } = await new H().open());
                                      } catch {
                                          return;
                                      }
                                      let l = lz(e);
                                      null != l && U.current && K.current(l, "eyedropper");
                                  },
                              }),
                          })
                        : null,
                ],
            }),
            null != s
                ? (0, n.jsxs)("div", {
                      className: tt.Sj,
                      children: [
                          (0, n.jsx)(d.E, {
                              id: v,
                              variant: "body-xs/semibold",
                              color: "text-muted",
                              children: y.COLOR_PICKER_RECENT_COLORS,
                          }),
                          Z.length > 0
                              ? (0, n.jsx)(ta, {
                                    tiles: Z,
                                    columns: Z.length,
                                    swatchSize: lP.md,
                                    gap: lL.md,
                                    selectedKey: Y,
                                    onSelect: (e) => D(e, "recent"),
                                    disabled: b,
                                    "aria-labelledby": v,
                                })
                              : (0, n.jsx)(d.E, {
                                    variant: "body-xs/normal",
                                    color: "text-muted",
                                    className: tt.j4,
                                    children: y.COLOR_PICKER_RECENT_COLORS_EMPTY,
                                }),
                      ],
                  })
                : null,
        ],
    });
}
function tf(e) {
    return (0, n.jsx)(th, { ...e });
}
var tx = t(51340),
    ty = t(499373),
    tg = t(834040);
function tv(e) {
    let { color: l, isActive: t, pencilSize: a } = e,
        o = lG(lW(l));
    return (0, n.jsx)("span", {
        className: r()(tt.TI, "dark" === o ? tt.$f : tt.PK, { [tt.lN]: t }),
        style: { backgroundColor: l },
        children: (0, n.jsx)(ef.PencilIcon, { size: "custom", width: a, height: a, color: "currentColor" }),
    });
}
function tC(e) {
    let {
            colors: l,
            width: t,
            rows: a,
            trackSize: i,
            activeIndex: s,
            onStopPress: d,
            stopActions: u,
            selectsStops: c = !1,
            groupLabel: p,
            disabled: b = !1,
        } = e,
        m = l7(),
        h = o.useRef([]),
        f = Math.round(0.55 * i),
        x = { width: t, background: lU(l, 90), "--custom-stop-bar-rows": a },
        y = (0, n.jsx)("div", {
            role: "group",
            "aria-label": p?.labelledBy == null ? (p?.ariaLabel ?? m.COLOR_PICKER_GRADIENT_STOPS) : void 0,
            "aria-labelledby": p?.labelledBy,
            "aria-describedby": p?.describedBy,
            className: r()(tt.qf, a <= 1 ? tt.WG : tt.bI),
            style: x,
            children: l.map((e, t) => {
                let a = `${m.COLOR_PICKER_GRADIENT_STOP(t + 1, l.length)}, ${e}`,
                    o = l.length > 1 ? t / (l.length - 1) : 0.5;
                return (0, n.jsx)(
                    l6.m,
                    {
                        text: a,
                        position: "top",
                        ariaHidden: !0,
                        children: (0, n.jsx)(tx.$, {
                            ref: (e) => {
                                h.current[t] = e;
                            },
                            "aria-label": a,
                            "aria-pressed": c ? t === s : void 0,
                            isDisabled: b,
                            onPress: () => {
                                let e = h.current[t];
                                null != e && d(t, e);
                            },
                            className: tt.ds,
                            style: { "--custom-stop-position": o },
                            children: (0, n.jsx)(tv, { color: e, isActive: t === s, pencilSize: f }),
                        }),
                    },
                    t,
                );
            }),
        });
    return null == u
        ? y
        : (0, n.jsxs)("div", {
              className: tt.to,
              children: [
                  y,
                  (0, n.jsx)(l6.m, {
                      text: m.COLOR_PICKER_ADD_GRADIENT_STOP,
                      ariaHidden: !0,
                      children: (0, n.jsx)(ll.K, {
                          variant: "secondary",
                          size: "sm",
                          icon: ty.PlusMediumIcon,
                          "aria-label": m.COLOR_PICKER_ADD_GRADIENT_STOP,
                          disabled: b || !u.canAdd,
                          onClick: u.onAdd,
                      }),
                  }),
                  (0, n.jsx)(l6.m, {
                      text: m.COLOR_PICKER_REMOVE_GRADIENT_STOP,
                      ariaHidden: !0,
                      children: (0, n.jsx)(ll.K, {
                          variant: "secondary",
                          size: "sm",
                          icon: tg.MinusIcon,
                          "aria-label": m.COLOR_PICKER_REMOVE_GRADIENT_STOP,
                          disabled: b || !u.canRemove,
                          onClick: u.onRemove,
                      }),
                  }),
              ],
          });
}
var tj = t(561392),
    tw = t(286615);
let tS = 'input:not([disabled]):not([aria-hidden="true"]), button:not([disabled]), [tabindex]:not([tabindex="-1"])';
function tV(e, l) {
    let t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8,
        {
            refs: a,
            floatingStyles: n,
            isOpen: i,
            setIsOpen: r,
            context: s,
            getFloatingProps: d,
            getReferenceProps: u,
        } = (0, tj.u)({ placement: e, fallbackPlacements: l, matchReferenceWidth: !1, offset: t }),
        { isMounted: c, styles: p } = (0, tw.DL)(s, {
            initial: { opacity: 0, transform: "scale(0.96)" },
            duration: 100,
        }),
        b = o.useRef(null),
        m = o.useCallback((e) => a.setReference(e), [a]),
        h = o.useCallback((e) => a.setPositionReference(e), [a]),
        f = o.useCallback(
            (e) => {
                ((b.current = e), a.setFloating(e));
            },
            [a],
        );
    return (
        o.useEffect(() => {
            if (!i || !c) return;
            let e = requestAnimationFrame(() => {
                let e = b.current,
                    l = document.activeElement;
                null == e || (null != l && e.contains(l) && l.matches(tS)) || e.querySelector(tS)?.focus();
            });
            return () => cancelAnimationFrame(e);
        }, [i, c]),
        {
            isOpen: i,
            setIsOpen: r,
            isMounted: c,
            floatingStyles: n,
            transitionStyles: p,
            getFloatingProps: d,
            getReferenceProps: u,
            setReference: m,
            setPositionReference: h,
            setFloating: f,
        }
    );
}
function tk(e) {
    return !0 === e.fill ? "fill" : (e.size ?? "md");
}
function tE(e) {
    let {
        id: l,
        tiles: t,
        layout: a,
        selectedKey: o,
        onSelect: i,
        onCustomPress: r,
        customTileRef: s,
        customActive: d,
        disabled: u,
        ariaLabel: c,
        labelledBy: p,
        describedBy: b,
    } = e;
    return (0, n.jsx)(ta, {
        id: l,
        tiles: t,
        columns: a.columns,
        swatchSize: a.trackSize,
        gap: a.gap,
        selectedKey: o,
        onSelect: i,
        onCustomPress: r,
        customTileRef: s,
        customActive: d,
        disabled: u,
        "aria-label": c,
        "aria-labelledby": p,
        "aria-describedby": b,
    });
}
function tM(e) {
    let { floatingProps: l, setFloating: t, floatingStyles: a, transitionStyles: o, label: i, children: r } = e;
    return (0, n.jsx)("div", {
        ...l,
        ref: t,
        style: a,
        className: tt.oO,
        children: (0, n.jsx)(lQ.n1, {
            contain: !0,
            restoreFocus: !0,
            autoFocus: !0,
            children: (0, n.jsx)(lJ.lG, { "aria-label": i, style: o, className: tt.r3, children: r }),
        }),
    });
}
function tI(e) {
    let {
            id: l,
            disabled: t,
            labelledBy: a,
            describedBy: i,
            value: r,
            onChange: s,
            onChangeEnd: d,
            presets: u,
            defaultColor: c,
            defaultLabel: p,
            allowCustom: b = !0,
            recentColors: m,
            onRecentColorsChange: h,
            rows: f = "auto",
            showEyeDropper: x,
            "aria-label": y,
        } = e,
        g = l7(),
        v = o.useRef(null),
        C = tk(e),
        j = o.useMemo(() => l$(u), [u]),
        w = (function (e, l) {
            let t = null != e ? lz(e) : null,
                a = null != t && !l.some((e) => e.value === t),
                [n, i] = o.useState(a ? t : null);
            return (a && t !== n && i(t), a ? t : n);
        })(r, j),
        S = ts(v, "auto" === f || "fill" === C),
        {
            tiles: V,
            layout: k,
            selectedKey: E,
        } = tr({
            value: r,
            presets: j,
            defaultColor: c,
            defaultLabel: p,
            showCustom: b,
            customColor: w,
            rows: f,
            size: C,
            availableWidth: S,
        }),
        {
            isOpen: M,
            setIsOpen: I,
            isMounted: R,
            floatingStyles: D,
            transitionStyles: A,
            getFloatingProps: T,
            setReference: B,
            setPositionReference: N,
            setFloating: P,
        } = tV("bottom-start");
    function L(e) {
        (s(e), d?.(e));
    }
    let O = o.useMemo(() => j.map((e) => e.value), [j]);
    return (0, n.jsxs)("div", {
        ref: v,
        className: tt.FB,
        "data-mana-component": "color-swatch-picker",
        children: [
            (0, n.jsx)("div", {
                ref: N,
                "aria-hidden": !!M || void 0,
                children: (0, n.jsx)(tE, {
                    id: l,
                    tiles: V,
                    layout: k,
                    selectedKey: E,
                    onSelect: function (e) {
                        e === lO ? L(null) : "custom" === e ? null != w && L(w) : L(e);
                    },
                    onCustomPress: t ? void 0 : () => I(!0),
                    customTileRef: B,
                    customActive: M,
                    disabled: t,
                    ariaLabel: y,
                    labelledBy: a,
                    describedBy: i,
                }),
            }),
            M && R
                ? (0, n.jsx)(tM, {
                      floatingProps: T(),
                      setFloating: P,
                      floatingStyles: D,
                      transitionStyles: A,
                      label: g.COLOR_PICKER_CUSTOM_COLOR,
                      children: (0, n.jsx)(th, {
                          value: w ?? r,
                          onChange: s,
                          onChangeEnd: null == d ? void 0 : (e) => d(e),
                          defaultColor: c,
                          recentColors: m,
                          onRecentColorsChange: h,
                          excludedRecentColors: O,
                          showEyeDropper: x,
                          disabled: t,
                          className: tt.Z3,
                      }),
                  })
                : null,
        ],
    });
}
function tR(e) {
    let {
            id: l,
            disabled: t,
            labelledBy: a,
            describedBy: i,
            value: r,
            onChange: s,
            onChangeEnd: d,
            presets: u,
            allowCustom: c = !0,
            recentColors: p,
            onRecentColorsChange: b,
            rows: m = "auto",
            showEyeDropper: h,
            "aria-label": f,
            selectedStop: x,
            onSelectedStopChange: y,
            allowStopCountChange: g = !1,
            maxStops: v = 6,
        } = e,
        C = l7(),
        j = o.useRef(null),
        w = tk(e),
        S = o.useMemo(
            () =>
                (function (e) {
                    let l = new Set(),
                        t = [];
                    for (let a of e) {
                        let e = lq(a.colors);
                        if (null == e) continue;
                        let n = lH(e);
                        l.has(n) || (l.add(n), t.push({ key: n, colors: e, name: a.name }));
                    }
                    return t;
                })(u),
            [u],
        ),
        [V, k] = (function (e, l) {
            let t = lq(e),
                a = null != t ? lH(t) : null,
                n = null != a && !l.some((e) => e.key === a),
                [i, r] = o.useState(n ? t : null);
            return (n && (null == i || lH(i) !== a) && r(t), [n ? t : i, r]);
        })(r, S),
        E = 0 === S.length,
        M = ts(j, "auto" === m || "fill" === w || E),
        I = c && g && null != x && null != y ? 80 : 0,
        {
            tiles: R,
            layout: D,
            selectedKey: A,
        } = (function (e) {
            let { value: l, presets: t, hasStopBar: a, rows: n, size: i, availableWidth: r } = e,
                s = ti(),
                d = o.useMemo(() => {
                    let e = lq(l);
                    return null != e ? lH(e) : null;
                }, [l]);
            return o.useMemo(() => {
                let e = lX({
                        presetCount: t.length,
                        leadingCount: 0,
                        hasStopBar: a,
                        rows: n,
                        size: i,
                        availableWidth: r,
                    }),
                    l = lZ(e, 0, t.length);
                return {
                    tiles: t.map((e, t) => ({
                        key: e.key,
                        kind: "color",
                        color: null,
                        colors: e.colors,
                        name: e.name ?? e.colors.map(s).join(", "),
                        ...l.presets[t],
                    })),
                    layout: e,
                    selectedKey: t.some((e) => e.key === d) ? d : null,
                };
            }, [t, a, n, i, r, d, s]);
        })({ value: r, presets: S, hasStopBar: c, rows: m, size: w, availableWidth: null == M || E ? M : M - I }),
        [T, B] = o.useState(null),
        {
            isOpen: N,
            setIsOpen: P,
            isMounted: L,
            floatingStyles: O,
            transitionStyles: F,
            getFloatingProps: z,
            setReference: $,
            setPositionReference: _,
            setFloating: G,
        } = tV("bottom-start"),
        W = V ?? lq(r) ?? S[0]?.colors ?? null,
        q = null != x && null != y ? { stop: x, select: y } : null,
        H = null == q && N ? T : null,
        U = Math.min(Math.max(v, 2), 6);
    function K(e) {
        (k(e), s(e), d?.(e));
    }
    let X =
        g && null != q && null != W
            ? {
                  canAdd: W.length < U,
                  canRemove: W.length > 2,
                  onAdd: () => {
                      let e = (function (e) {
                          let l = e[e.length - 1];
                          if (null == l || e.length >= 6) return [...e];
                          let t = (0, lT.H0)(l).toFormat("hsl"),
                              a = t.withChannelValue("hue", (t.getChannelValue("hue") + 15) % 360).toString("hex");
                          return [...e, a];
                      })(W);
                      (K(e), q.select(e.length - 1));
                  },
                  onRemove: () => {
                      var e;
                      let l = ((e = q.stop), W.length <= 2 ? [...W] : W.filter((l, t) => t !== e));
                      (K(l), q.select(Math.min(q.stop, l.length - 1)));
                  },
              }
            : void 0;
    function Z(e, l) {
        let t = (W ?? []).map((t, a) => (a === e ? l : t));
        return (k(t), t);
    }
    let Y = E && null != M ? Math.max(D.stopBarWidth, M - (null != X ? I : 0)) : D.stopBarWidth,
        Q = o.useMemo(() => S.flatMap((e) => e.colors), [S]),
        J = { "--custom-color-picker-swatch-size": `${D.trackSize}px`, "--custom-color-picker-gap": `${D.gap}px` };
    return (0, n.jsxs)("div", {
        ref: j,
        className: tt.FB,
        "data-mana-component": "color-swatch-picker",
        children: [
            (0, n.jsxs)("div", {
                ref: _,
                "aria-hidden": !!N || void 0,
                className: tt.Tw,
                style: J,
                children: [
                    c && null != W
                        ? (0, n.jsx)(tC, {
                              colors: W,
                              width: Y,
                              rows: D.leadingRows,
                              trackSize: D.trackSize,
                              activeIndex: q?.stop ?? H,
                              disabled: t,
                              stopActions: X,
                              selectsStops: null != q,
                              groupLabel: 0 === R.length ? { ariaLabel: f, labelledBy: a, describedBy: i } : void 0,
                              onStopPress: (e, l) => {
                                  null != q ? q.select(e) : ($(l), B(e), P(!0));
                              },
                          })
                        : null,
                    R.length > 0
                        ? (0, n.jsx)(tE, {
                              id: l,
                              tiles: R,
                              layout: D,
                              selectedKey: A,
                              onSelect: function (e) {
                                  let l = S.find((l) => l.key === e);
                                  null != l && (s(l.colors), d?.(l.colors));
                              },
                              customActive: !1,
                              disabled: t,
                              ariaLabel: f,
                              labelledBy: a,
                              describedBy: i,
                          })
                        : null,
                ],
            }),
            null != H && null != W && L
                ? (0, n.jsx)(tM, {
                      floatingProps: z(),
                      setFloating: G,
                      floatingStyles: O,
                      transitionStyles: F,
                      label: C.COLOR_PICKER_GRADIENT_STOP(H + 1, W.length),
                      children: (0, n.jsx)(th, {
                          value: W[H],
                          onChange: (e) => {
                              null != e && s(Z(H, e));
                          },
                          onChangeEnd:
                              null == d
                                  ? void 0
                                  : (e) => {
                                        null != e && d(Z(H, e));
                                    },
                          recentColors: p,
                          onRecentColorsChange: b,
                          excludedRecentColors: Q,
                          showEyeDropper: h,
                          disabled: t,
                          className: tt.Z3,
                      }),
                  })
                : null,
        ],
    });
}
function tD(e) {
    return "gradient" === e.mode ? (0, n.jsx)(tR, { ...e }) : (0, n.jsx)(tI, { ...e });
}
function tA(e) {
    let { fieldProps: l, props: t } = (0, l0.n)(e),
        a = null != l.label && "" !== l.label;
    return (0, n.jsx)(l0.D, {
        ...l,
        children: (e) =>
            (0, n.jsx)(tD, {
                ...t,
                id: e.controlId,
                disabled: l.disabled ?? !1,
                labelledBy: a ? e.labelId : void 0,
                describedBy: lY(e.describedById, e.errorMessageId),
            }),
    });
}
function tT(e) {
    let {
            value: l,
            onChange: t,
            onChangeEnd: a,
            presets: i,
            defaultColor: r,
            defaultLabel: s,
            recentColors: d,
            onRecentColorsChange: u,
            rows: c = "auto",
            size: p = "sm",
            showEyeDropper: b,
            disabled: m = !1,
            "aria-label": h,
            "aria-labelledby": f,
        } = e,
        x = o.useMemo(() => l$(i ?? []), [i]),
        {
            tiles: y,
            layout: g,
            selectedKey: v,
        } = tr({
            value: l,
            presets: x,
            defaultColor: r,
            defaultLabel: s,
            showCustom: !1,
            customColor: null,
            rows: c,
            size: p,
            availableWidth: 360,
        }),
        C = o.useMemo(() => x.map((e) => e.value), [x]),
        j = g.columns * g.trackSize + Math.max(g.columns - 1, 0) * g.gap,
        w = { "--custom-color-picker-panel-width": `${Math.max(j, 248)}px` },
        S = y.length > 0;
    return (0, n.jsxs)("div", {
        className: tt.nd,
        style: w,
        "data-mana-component": "color-picker",
        children: [
            S
                ? (0, n.jsxs)(n.Fragment, {
                      children: [
                          (0, n.jsx)(ta, {
                              tiles: y,
                              columns: g.columns,
                              swatchSize: g.trackSize,
                              gap: g.gap,
                              selectedKey: v,
                              onSelect: function (e) {
                                  let l = e === lO ? null : e;
                                  (t(l), a?.(l));
                              },
                              disabled: m,
                              "aria-label": h,
                              "aria-labelledby": f,
                          }),
                          (0, n.jsx)("div", { className: tt.aZ }),
                      ],
                  })
                : null,
            (0, n.jsx)(th, {
                value: l,
                onChange: t,
                onChangeEnd: null == a ? void 0 : (e) => a(e),
                defaultColor: r,
                recentColors: d,
                onRecentColorsChange: u,
                excludedRecentColors: C,
                showEyeDropper: b,
                disabled: m,
                "aria-label": S ? void 0 : h,
                "aria-labelledby": S ? void 0 : f,
            }),
        ],
    });
}
var tB = t(140735),
    tN = t(320448),
    tP = t(862301);
let tL = ["left-start", "bottom-start", "top-start"],
    tO = ["right-start", "bottom-start", "top-start"];
function tF(e) {
    let { placement: l } = e;
    return l.startsWith("left") || l.startsWith("right") ? { mainAxis: 12, crossAxis: -24 } : 8;
}
function tz(e) {
    let { fieldProps: l, props: t } = (0, l0.n)(e),
        { value: a, presets: i, defaultColor: s, defaultLabel: u, "aria-label": c, ...p } = t,
        b = l7(),
        { locale: m, direction: h } = (0, to.Y)(),
        f = o.useId(),
        x = o.useId(),
        y = l.disabled ?? !1,
        g = null != l.label && "" !== l.label,
        v = null != l.errorMessage && "" !== l.errorMessage,
        C = l$(i ?? []),
        j = null != a ? lz(a) : null,
        w = null,
        S = null;
    if (null == j) (null != s || null != u) && (w = u ?? b.COLOR_PICKER_DEFAULT);
    else {
        let e = C.find((e) => e.value === j)?.name ?? b.COLOR_PICKER_COLOR_NAME(j);
        ((w = e ?? j), (S = null != e ? null : l_(j, m)));
    }
    let V = j ?? (null != s ? lz(s) : null),
        {
            isOpen: k,
            setIsOpen: E,
            isMounted: M,
            floatingStyles: I,
            transitionStyles: R,
            getFloatingProps: D,
            getReferenceProps: A,
            setReference: T,
            setFloating: B,
        } = tV("rtl" === h ? "left-start" : "right-start", "rtl" === h ? tO : tL, tF),
        N = o.useRef(!1);
    function P() {
        ((N.current = !0),
            setTimeout(() => {
                N.current = !1;
            }),
            E(!k));
    }
    let L = o.useRef(!1),
        O = o.useRef(null),
        F = o.useCallback(
            (e) => {
                ((O.current = e), T(e));
            },
            [T],
        );
    function z(e) {
        let l = L.current;
        ((L.current = !1),
            e.target instanceof Element &&
                null != e.target.closest("button") &&
                !N.current &&
                !y &&
                (!l || k) &&
                E(!k));
    }
    return (
        o.useEffect(() => {
            let e = O.current?.ownerDocument ?? document;
            function l() {
                L.current = k;
            }
            return (e.addEventListener("pointerdown", l, !0), () => e.removeEventListener("pointerdown", l, !0));
        }, [k]),
        (0, n.jsx)(l0.D, {
            ...l,
            children: (e) =>
                (0, n.jsxs)(n.Fragment, {
                    children: [
                        (0, n.jsx)(tP.F, {
                            ref: F,
                            ...A(),
                            onClickCapture: z,
                            disabled: y,
                            validation: { hasError: v },
                            className: r()(tt.LF, { [tt.P7]: k }),
                            children: (0, n.jsxs)(tx.$, {
                                id: e.controlId,
                                className: tt.hZ,
                                isDisabled: y,
                                onPress: P,
                                "aria-haspopup": "dialog",
                                "aria-expanded": k,
                                "aria-labelledby": g ? `${e.labelId} ${f}` : null != c ? `${x} ${f}` : void 0,
                                "aria-describedby": lY(e.describedById, e.errorMessageId),
                                "data-mana-component": "color-picker-input",
                                children: [
                                    g || null == c ? null : (0, n.jsx)(tB.A, { id: x, children: c }),
                                    (0, n.jsx)("span", {
                                        "aria-hidden": !0,
                                        className: r()(tt.LY, { [tt.zO]: null == V }),
                                        style: null != V ? { backgroundColor: V } : void 0,
                                    }),
                                    (0, n.jsxs)(d.E, {
                                        id: f,
                                        tag: "span",
                                        variant: "body-sm/medium",
                                        color: "none",
                                        className: tt.GA,
                                        children: [w, null != S ? (0, n.jsxs)(tB.A, { children: [", ", S] }) : null],
                                    }),
                                    (0, n.jsx)(tN.ChevronSmallRightIcon, {
                                        "aria-hidden": !0,
                                        size: "sm",
                                        color: "currentColor",
                                        className: tt._X,
                                    }),
                                ],
                            }),
                        }),
                        k && M
                            ? (0, n.jsx)("div", {
                                  ...D(),
                                  ref: B,
                                  style: I,
                                  className: tt.oO,
                                  children: (0, n.jsx)(lQ.n1, {
                                      contain: !0,
                                      restoreFocus: !0,
                                      autoFocus: !0,
                                      children: (0, n.jsx)(lJ.lG, {
                                          "aria-label": g ? void 0 : c,
                                          "aria-labelledby": g ? e.labelId : void 0,
                                          style: R,
                                          className: tt.r3,
                                          children: (0, n.jsx)(tT, {
                                              ...p,
                                              value: a,
                                              presets: i,
                                              defaultColor: s,
                                              defaultLabel: u,
                                              disabled: y,
                                              "aria-label": g ? void 0 : c,
                                              "aria-labelledby": g ? e.labelId : void 0,
                                          }),
                                      }),
                                  }),
                              })
                            : null,
                    ],
                }),
        })
    );
}
var t$ = t(939249),
    t_ = t(305866);
function tG(e) {
    return [...lN.slice(0, e), ...lN.slice(10, 10 + e)];
}
let tW = lN.slice(0, 8),
    tq = [
        { value: "#1ABC9C", name: "Teal" },
        { value: "#2ECC71", name: "Light green" },
        { value: "#3498DB", name: "Sky blue" },
        { value: "#9B59B6", name: "Purple" },
        { value: "#11806A", name: "Dark teal" },
        { value: "#1F8B4C", name: "Green" },
        { value: "#206694", name: "Blue" },
        { value: "#71368A", name: "Dark purple" },
    ],
    tH = { role: lN, sixteen: tG(8), eight: tG(4), named: tq, none: [] },
    tU = [
        { label: "md (28 px)", value: "md" },
        { label: "sm (24 px)", value: "sm" },
    ];
function tK(e) {
    return { width: e, maxWidth: "100%" };
}
let tX = { width: 248 },
    tZ = {
        width: "fit-content",
        backgroundColor: "var(--background-surface-high)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "var(--radius-md)",
        boxShadow: "var(--shadow-high)",
    },
    tY = {
        width: "fit-content",
        backgroundColor: "var(--background-surface-high)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "var(--radius-md)",
    },
    tQ = { ...tK(660), backgroundColor: "var(--background-base-lower)", borderRadius: "var(--radius-md)" },
    tJ = { backgroundColor: "var(--background-base-lower)", borderRadius: "var(--radius-sm)" },
    t0 = { width: 32, height: 32, borderRadius: "50%", backgroundColor: "var(--background-mod-strong)" },
    t1 = { full: { width: "100%" }, 520: tK(520), 400: tK(400), 320: tK(320) },
    t2 = [
        { colors: ["#AA3B3B", "#FF4848"], name: "Fire" },
        { colors: ["#D4843D", "#FFDE90"], name: "Gold dust" },
        { colors: ["#369876", "#71FF9E"], name: "Emerald" },
        { colors: ["#4CADD0", "#B2F9FF"], name: "Diamond" },
        { colors: ["#9E6BFF", "#9FC1FF"], name: "Blurple" },
        { colors: ["#FF5DD6", "#FF9CBF"], name: "Cupid" },
        { colors: ["#907575", "#FFCEC6"], name: "Rose gold" },
        { colors: ["#9B8666", "#FFE1B4"], name: "Desert" },
        { colors: ["#749472", "#B3E1B9"], name: "Moss" },
        { colors: ["#8799AE", "#F1F7FF"], name: "Platinum" },
        { colors: ["#826BC2", "#B7A7F1"], name: "Plum" },
        { colors: ["#965F7F", "#FFAADC"], name: "Rose" },
    ],
    t4 = [
        { colors: ["#2AAEA6", "#FFC490"], name: "Lagoon" },
        { colors: ["#E45EFF", "#267DE0"], name: "Arcade" },
        { colors: ["#7E4FCB", "#67CB98"], name: "Aurora" },
        { colors: ["#EFB4AA", "#E46CE2"], name: "Blossom" },
        { colors: ["#F5983C", "#E55AE7"], name: "Sunset" },
    ],
    t3 = [
        { colors: ["#FE9242", "#35ED7E", "#FFE047", "#FF4CD2", "#5865F2"], name: "Rainbow" },
        { colors: ["#7EE7D8", "#7CCBFF", "#7F8CFF", "#B56DFF", "#F38AD8"], name: "Dreamy" },
        { colors: ["#7A0906", "#C81E12", "#F45A18", "#FF9500", "#FFD447"], name: "Ember" },
    ],
    t5 = { role: t2, displayName: t4, prism: t3 },
    t6 = ["#5865F2", "#7EE787"],
    t8 = ["#FF7AB6", "#FFC490", "#4FDFC1", "#3498DB", "#9B59B6"],
    t9 = "#99AAB5",
    t7 = "#5865F2",
    ae = ["#FF7AB6", "#4FDFC1", "#5865F2"];
function al(e) {
    let { value: l, recentColors: t } = e,
        a = null == t ? "" : `. Recent: ${t.length > 0 ? t.join(", ") : "none"}`;
    return (0, n.jsxs)(d.E, {
        variant: "body-sm/normal",
        color: "text-muted",
        children: ["Value: ", l ?? "null (Default)", a],
    });
}
function at(e) {
    return "swatch" === e.part;
}
function aa(e) {
    return at(e) && "gradient" === e.mode;
}
function an(e) {
    return "swatch" === e.part || "input" === e.part;
}
function ao(e) {
    return "editor" === e.part || "panel" === e.part;
}
function ai(e) {
    return "editor" !== e.part && !aa(e);
}
function ar(e) {
    return !at(e) || !0 === e.allowCustom;
}
function as(e) {
    let {
            part: l,
            mode: t,
            gradientPresetSet: a,
            label: i,
            hideLabel: r,
            ariaLabel: s,
            nameWith: u,
            description: p,
            layout: b,
            presetSet: m,
            showDefault: h,
            defaultLabel: f,
            allowCustom: x,
            fill: y,
            size: g,
            popoverSize: v,
            rows: C,
            width: j,
            startWithoutValue: w,
            errorMessage: S,
            required: V,
            showEyeDropper: k,
            withRecentColors: E,
            disabled: M,
        } = e,
        I = o.useId(),
        R = "input" === l || ("editor" === l && w) ? null : "#3498DB",
        [D, A] = o.useState(R),
        [T, B] = o.useState(R),
        [N, P] = o.useState(t6),
        [L, O] = o.useState(t6),
        [F, z] = o.useState(ae),
        $ = { recentColors: E ? F : void 0, onRecentColorsChange: z },
        _ = {
            label: "" !== i ? i : void 0,
            hideLabel: r,
            "aria-label": "" === i ? s : void 0,
            description: "" !== p ? p : void 0,
            layout: b,
            errorMessage: "" !== S ? S : void 0,
            required: V,
        },
        G = { "aria-label": "aria-label" === u ? s : void 0, "aria-labelledby": "aria-labelledby" === u ? I : void 0 },
        W = {
            value: D,
            onChange: A,
            onChangeEnd: B,
            presets: tH[m],
            defaultColor: h ? t9 : void 0,
            defaultLabel: h && "" !== f ? f : void 0,
        },
        q = y ? { fill: !0 } : { size: g },
        H = "swatch" === l && "gradient" === t;
    return (0, n.jsxs)(c.B, {
        gap: 16,
        children: [
            (0, n.jsx)(d.E, {
                variant: "body-sm/semibold",
                color: "text-feedback-warning",
                children:
                    "Experimental: imported from @discordapp/design/experimental/web, and its API may change before it moves to the stable export.",
            }),
            ao({ part: l }) && "aria-labelledby" === u
                ? (0, n.jsx)(Z.D, { variant: "heading-md/semibold", id: I, children: s })
                : null,
            "swatch" === l
                ? (0, n.jsx)("div", {
                      style: t1[j],
                      children: H
                          ? (0, n.jsx)(tA, {
                                ..._,
                                ...$,
                                ...q,
                                mode: "gradient",
                                value: N,
                                onChange: P,
                                onChangeEnd: O,
                                presets: t5[a],
                                allowCustom: x,
                                rows: C,
                                showEyeDropper: k,
                                disabled: M,
                            })
                          : (0, n.jsx)(tA, {
                                ..._,
                                ...$,
                                ...q,
                                ...W,
                                allowCustom: x,
                                rows: C,
                                showEyeDropper: k,
                                disabled: M,
                            }),
                  })
                : null,
            "editor" === l
                ? (0, n.jsx)(c.B, {
                      padding: 16,
                      fullWidth: !1,
                      style: { ...tZ, ...tX },
                      children: (0, n.jsx)(tf, {
                          ...G,
                          ...$,
                          value: D,
                          onChange: A,
                          onChangeEnd: B,
                          defaultColor: t9,
                          showEyeDropper: k,
                          disabled: M,
                      }),
                  })
                : null,
            "panel" === l
                ? (0, n.jsx)(c.B, {
                      padding: 16,
                      fullWidth: !1,
                      style: tZ,
                      children: (0, n.jsx)(tT, { ...G, ...$, ...W, rows: C, size: v, showEyeDropper: k, disabled: M }),
                  })
                : null,
            "input" === l
                ? (0, n.jsx)("div", {
                      style: tK(520),
                      children: (0, n.jsx)(tz, { ..._, ...$, ...W, rows: C, size: v, showEyeDropper: k, disabled: M }),
                  })
                : null,
            H
                ? (0, n.jsxs)(d.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: ["Value: ", N.join(", "), ". Saved in onChangeEnd: ", L.join(", ")],
                  })
                : (0, n.jsxs)(n.Fragment, {
                      children: [
                          (0, n.jsx)(al, { value: D, recentColors: E ? F : void 0 }),
                          (0, n.jsxs)(d.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: ["Saved in onChangeEnd: ", T ?? "null"],
                          }),
                      ],
                  }),
        ],
    });
}
let ad = {
    backgroundColor: "var(--background-base-lower)",
    border: "1px solid var(--border-subtle)",
    borderRadius: "var(--radius-md)",
};
function au(e) {
    let { title: l, description: t, children: a } = e;
    return (0, n.jsxs)(c.B, {
        gap: 12,
        children: [
            (0, n.jsxs)(c.B, {
                gap: 4,
                children: [
                    (0, n.jsx)(Z.D, { variant: "heading-md/semibold", children: l }),
                    (0, n.jsx)(d.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
                ],
            }),
            (0, n.jsx)(c.B, { direction: "horizontal", wrap: !0, gap: 16, align: "start", children: a }),
        ],
    });
}
function ac(e) {
    let { title: l, width: t = 360, children: a } = e;
    return (0, n.jsxs)(c.B, {
        gap: 12,
        padding: 16,
        fullWidth: !1,
        style: { ...ad, ...tK(t) },
        children: [(0, n.jsx)(d.E, { variant: "body-sm/semibold", color: "text-strong", children: l }), a],
    });
}
function ap(e) {
    let { label: l, color: t, position: a, onChange: i, recentColors: r, onRecentColorsChange: s } = e,
        d = o.useRef(null);
    return (0, n.jsx)(ej.Y, {
        targetElementRef: d,
        position: "right",
        align: "top",
        spacing: 12,
        renderPopout: () =>
            (0, n.jsx)(t_.l, {
                "aria-label": l,
                style: { ...tZ, padding: "var(--space-16)" },
                children: (0, n.jsx)("div", {
                    style: tX,
                    children: (0, n.jsx)(tf, {
                        "aria-label": l,
                        value: t,
                        onChange: i,
                        recentColors: r,
                        onRecentColorsChange: s,
                    }),
                }),
            }),
        children: (e) => {
            let { onClick: o, onKeyDown: i, onMouseDown: r, "aria-expanded": s, "aria-controls": u } = e;
            return (0, n.jsx)(t$.D, {
                innerRef: d,
                "aria-label": `${l}, ${t}`,
                "aria-haspopup": "dialog",
                "aria-expanded": s,
                "aria-controls": u,
                onClick: o,
                onKeyDown: i,
                onMouseDown: r,
                style: {
                    position: "absolute",
                    left: "50%",
                    top: "top" === a ? 12 : void 0,
                    bottom: "bottom" === a ? 12 : void 0,
                    width: 40,
                    height: 40,
                    marginLeft: -20,
                    boxSizing: "border-box",
                    backgroundColor: t,
                    border: "3px solid var(--white)",
                    borderRadius: 12,
                    boxShadow: "var(--shadow-low)",
                    cursor: "pointer",
                },
            });
        },
    });
}
let ab = {
    position: "relative",
    width: 160,
    height: 160,
    borderRadius: "var(--radius-md)",
    boxShadow: "inset 0 0 0 1px var(--border-subtle)",
};
function am() {
    let [e, l] = o.useState("#1F2B22"),
        [t, a] = o.useState("#6B7A52"),
        [i, r] = o.useState(ae),
        s = { recentColors: i, onRecentColorsChange: r };
    return (0, n.jsxs)(c.B, {
        gap: 12,
        fullWidth: !1,
        children: [
            (0, n.jsx)(d.E, { variant: "body-md/medium", color: "text-strong", children: "Theme & Banner" }),
            (0, n.jsxs)(c.B, {
                direction: "horizontal",
                gap: 16,
                fullWidth: !1,
                children: [
                    (0, n.jsxs)("div", {
                        style: { ...ab, backgroundImage: `linear-gradient(180deg, ${e}, ${t})` },
                        children: [
                            (0, n.jsx)(ap, { label: "Primary color", color: e, position: "top", onChange: l, ...s }),
                            (0, n.jsx)(ap, { label: "Accent color", color: t, position: "bottom", onChange: a, ...s }),
                        ],
                    }),
                    (0, n.jsx)(c.B, {
                        justify: "center",
                        align: "center",
                        fullWidth: !1,
                        style: { ...ab, backgroundColor: "var(--background-mod-normal)" },
                        children: (0, n.jsx)(d.E, {
                            variant: "body-sm/medium",
                            color: "text-muted",
                            children: "Banner image",
                        }),
                    }),
                ],
            }),
        ],
    });
}
function ah() {
    let [e, l] = o.useState("#4FDFC1"),
        [t, a] = o.useState(ae);
    return (0, n.jsxs)(c.B, {
        gap: 16,
        padding: 16,
        fullWidth: !1,
        style: { ...tY, width: 280 },
        children: [
            (0, n.jsx)(d.E, { variant: "body-md/medium", color: "text-strong", children: "Accent color" }),
            (0, n.jsxs)(c.B, {
                gap: 4,
                padding: 12,
                style: tJ,
                children: [
                    (0, n.jsx)(d.E, {
                        variant: "body-md/semibold",
                        color: "none",
                        children: (0, n.jsx)("span", { style: { color: e ?? void 0 }, children: "nelly" }),
                    }),
                    (0, n.jsx)(d.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: "this color is live while you drag",
                    }),
                ],
            }),
            (0, n.jsx)(tf, {
                "aria-label": "Accent color",
                value: e,
                onChange: l,
                recentColors: t,
                onRecentColorsChange: a,
            }),
        ],
    });
}
function af() {
    let [e, l] = o.useState("#F1C40F");
    return (0, n.jsxs)(c.B, {
        direction: "horizontal",
        align: "center",
        gap: 12,
        padding: { top: "xs", right: "sm", bottom: "xs", left: "sm" },
        fullWidth: !1,
        style: tY,
        children: [
            (0, n.jsx)(d.E, { variant: "body-sm/medium", color: "text-muted", children: "Highlight" }),
            (0, n.jsx)(tA, {
                "aria-label": "Highlight",
                value: e,
                onChange: l,
                presets: tW,
                allowCustom: !1,
                rows: 1,
                size: "sm",
            }),
        ],
    });
}
function ax() {
    let [e, l] = o.useState("#9B59B6");
    return (0, n.jsxs)(c.B, {
        direction: "horizontal",
        align: "start",
        wrap: !0,
        gap: 24,
        padding: 16,
        fullWidth: !1,
        style: tY,
        children: [
            (0, n.jsx)("div", {
                style: { width: 236 },
                children: (0, n.jsx)(tA, {
                    label: "Presets",
                    value: e,
                    onChange: l,
                    presets: tG(6),
                    allowCustom: !1,
                    rows: 2,
                    size: "sm",
                }),
            }),
            (0, n.jsx)("div", {
                style: tX,
                children: (0, n.jsx)(tf, { "aria-label": "Custom", value: e, onChange: l }),
            }),
        ],
    });
}
function ay() {
    let [e, l] = o.useState("#E91E63"),
        [t, a] = o.useState([]);
    return (0, n.jsx)(c.B, {
        padding: 16,
        style: tQ,
        children: (0, n.jsx)(tA, {
            label: "Role color",
            description: "Members use the color of the highest role they have on the roles list.",
            value: e,
            onChange: l,
            presets: lN,
            defaultColor: t9,
            rows: 2,
            recentColors: t,
            onRecentColorsChange: a,
        }),
    });
}
function ag() {
    let [e, l] = o.useState(null);
    return (0, n.jsx)(c.B, {
        padding: 16,
        style: tQ,
        children: (0, n.jsx)(tz, {
            label: "Accent color",
            description: "Shown on buttons and highlights on your store page.",
            layout: "horizontal",
            value: e,
            onChange: l,
            presets: lN,
            defaultColor: t7,
        }),
    });
}
function av() {
    let [e, l] = o.useState("Archive"),
        [t, a] = o.useState(null);
    return (0, n.jsx)(c.B, {
        padding: 16,
        style: { ...tY, ...tK(440) },
        children: (0, n.jsxs)(c.B, {
            gap: 16,
            children: [
                (0, n.jsx)(Z.D, { variant: "heading-lg/semibold", children: "Folder settings" }),
                (0, n.jsx)(eK.k, { label: "Folder name", value: e, onChange: l }),
                (0, n.jsx)(tz, { label: "Folder color", value: t, onChange: a, presets: lN, defaultColor: t7 }),
            ],
        }),
    });
}
function aC() {
    let [e, l] = o.useState(["#9E6BFF", "#9FC1FF"]);
    return (0, n.jsx)(c.B, {
        padding: 16,
        style: tQ,
        children: (0, n.jsx)(tA, {
            mode: "gradient",
            label: "Role color",
            description: "Members use the color of the highest role they have on the roles list.",
            value: e,
            onChange: l,
            presets: t2,
            rows: 2,
        }),
    });
}
function aj(e) {
    let { effect: l } = e,
        t = "Gradient" === l ? t4 : t3,
        [a, i] = o.useState("Gradient" === l ? t6 : t8);
    return (0, n.jsx)(c.B, {
        padding: 16,
        style: { ...tY, ...tK(440) },
        children: (0, n.jsxs)(c.B, {
            gap: 16,
            children: [
                (0, n.jsxs)(c.B, {
                    direction: "horizontal",
                    align: "center",
                    gap: 12,
                    padding: 12,
                    style: tJ,
                    children: [
                        (0, n.jsx)(c.B, {
                            as: "span",
                            align: "center",
                            justify: "center",
                            fullWidth: !1,
                            style: t0,
                            "aria-hidden": !0,
                            children: (0, n.jsx)(d.E, {
                                variant: "body-sm/semibold",
                                color: "text-strong",
                                children: "N",
                            }),
                        }),
                        (0, n.jsx)(d.E, {
                            variant: "heading-lg/semibold",
                            color: "none",
                            tag: "span",
                            children: (0, n.jsx)("span", {
                                style: {
                                    backgroundImage: `linear-gradient(90deg, ${a.join(", ")})`,
                                    backgroundClip: "text",
                                    color: "transparent",
                                },
                                children: "Nelly",
                            }),
                        }),
                    ],
                }),
                (0, n.jsx)(tA, {
                    mode: "gradient",
                    label: l,
                    description: "Pick a preset or press a stop to edit it.",
                    value: a,
                    onChange: i,
                    presets: t,
                }),
            ],
        }),
    });
}
let aw = ["#5865F2", "#EB459E", "#2B1D56"];
function aS() {
    let [e, l] = o.useState(aw),
        [t, a] = o.useState(0);
    return (0, n.jsxs)(c.B, {
        gap: 8,
        style: tK(300),
        children: [
            (0, n.jsx)(tA, {
                mode: "gradient",
                "aria-label": "Theme colors",
                value: e,
                onChange: l,
                presets: [],
                selectedStop: t,
                onSelectedStopChange: a,
                allowStopCountChange: !0,
                maxStops: 5,
            }),
            (0, n.jsx)(tf, {
                "aria-label": `Theme color ${t + 1}`,
                value: e[t],
                onChange: (e) => l((l) => l.map((l, a) => (a === t ? e : l))),
            }),
        ],
    });
}
function aV() {
    let [e, l] = o.useState("#3498DB"),
        [t, a] = o.useState(t6),
        [i, r] = o.useState(ae),
        s = { value: e, onChange: l, recentColors: i, onRecentColorsChange: r };
    return (0, n.jsxs)(c.B, {
        gap: 32,
        padding: { top: "md" },
        children: [
            (0, n.jsxs)(au, {
                title: "Building blocks",
                description:
                    "ColorSwatchPicker chooses from presets. ColorEditor creates any color. These cards share one value.",
                children: [
                    (0, n.jsx)(ac, {
                        title: "ColorSwatchPicker",
                        width: 440,
                        children: (0, n.jsx)(tA, {
                            label: "Role Color",
                            ...s,
                            presets: tG(5),
                            defaultColor: t9,
                            rows: 2,
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "ColorSwatchPicker in gradient mode",
                        width: 440,
                        children: (0, n.jsx)(tA, {
                            mode: "gradient",
                            label: "Gradient",
                            value: t,
                            onChange: a,
                            presets: t4,
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "ColorEditor",
                        width: 280,
                        children: (0, n.jsx)(tf, { "aria-label": "Color", ...s, defaultColor: t9 }),
                    }),
                ],
            }),
            (0, n.jsxs)(au, {
                title: "Composed parts",
                description:
                    "ColorPicker puts the swatches over the editor, for popouts. ColorPickerInput is a field that opens ColorPicker beside it.",
                children: [
                    (0, n.jsx)(ac, {
                        title: "ColorPicker",
                        width: 400,
                        children: (0, n.jsx)(c.B, {
                            padding: 16,
                            fullWidth: !1,
                            style: tZ,
                            children: (0, n.jsx)(tT, { "aria-label": "Color", ...s, presets: tG(8), defaultColor: t9 }),
                        }),
                    }),
                    (0, n.jsxs)(ac, {
                        title: "ColorPickerInput",
                        width: 440,
                        children: [
                            (0, n.jsx)(tz, { label: "Name color", ...s, presets: tG(8), defaultColor: t9 }),
                            (0, n.jsx)(al, { value: e, recentColors: i }),
                        ],
                    }),
                ],
            }),
            (0, n.jsxs)(au, {
                title: "Bespoke compositions",
                description: "Built in this file from the two blocks, the way a product would. They aren't exported.",
                children: [
                    (0, n.jsx)(ac, {
                        title: "Profile theme tile: each stop opens an editor-only popout",
                        width: 440,
                        children: (0, n.jsx)(am, {}),
                    }),
                    (0, n.jsx)(ac, { title: "ColorEditor inline in a card", width: 344, children: (0, n.jsx)(ah, {}) }),
                    (0, n.jsx)(ac, { title: "Swatches only, in a toolbar", width: 440, children: (0, n.jsx)(af, {}) }),
                    (0, n.jsx)(ac, {
                        title: "Swatches and editor side by side",
                        width: 600,
                        children: (0, n.jsx)(ax, {}),
                    }),
                ],
            }),
        ],
    });
}
function ak() {
    return (0, n.jsxs)(c.B, {
        gap: 32,
        padding: { top: "md" },
        children: [
            (0, n.jsxs)(au, {
                title: "Solid colors",
                description: "Settings surfaces with inline swatches and with a field.",
                children: [
                    (0, n.jsx)(ac, {
                        title: "Role settings: inline swatches in two rows",
                        width: 724,
                        children: (0, n.jsx)(ay, {}),
                    }),
                    (0, n.jsx)(ac, {
                        title: "A settings row: the field beside its label",
                        width: 724,
                        children: (0, n.jsx)(ag, {}),
                    }),
                    (0, n.jsx)(ac, {
                        title: "Folder settings: the field in a narrow modal",
                        width: 504,
                        children: (0, n.jsx)(av, {}),
                    }),
                ],
            }),
            (0, n.jsxs)(au, {
                title: "Gradients",
                description: "Gradient mode in role settings, display name styles, and the custom theme editor.",
                children: [
                    (0, n.jsx)(ac, {
                        title: "Role color, gradient style: two rows",
                        width: 724,
                        children: (0, n.jsx)(aC, {}),
                    }),
                    (0, n.jsx)(ac, {
                        title: "Display name, Gradient: one row",
                        width: 504,
                        children: (0, n.jsx)(aj, { effect: "Gradient" }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "Display name, Prism: five stops",
                        width: 504,
                        children: (0, n.jsx)(aj, { effect: "Prism" }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "Custom theme sidebar: the stop bar alone, with the editor below",
                        width: 332,
                        children: (0, n.jsx)(aS, {}),
                    }),
                ],
            }),
        ],
    });
}
function aE() {
    return (0, n.jsxs)(c.B, {
        gap: 32,
        padding: { top: "md" },
        children: [
            (0, n.jsxs)(au, {
                title: "Swatch tiles",
                description: "Each tile state, with 8 named presets in two rows.",
                children: [
                    (0, n.jsx)(ac, {
                        title: "Default selected",
                        children: (0, n.jsx)(tA, {
                            "aria-label": "Default selected",
                            value: null,
                            onChange: () => {},
                            presets: tq,
                            rows: 2,
                            defaultColor: t9,
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "Preset selected",
                        children: (0, n.jsx)(tA, {
                            "aria-label": "Preset selected",
                            value: "#2ECC71",
                            onChange: () => {},
                            presets: tq,
                            rows: 2,
                            defaultColor: t9,
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "Custom selected",
                        children: (0, n.jsx)(tA, {
                            "aria-label": "Custom selected",
                            value: "#C0FFEE",
                            onChange: () => {},
                            presets: tq,
                            rows: 2,
                            defaultColor: t9,
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "Default label, no default color",
                        children: (0, n.jsx)(tA, {
                            "aria-label": "Default label",
                            value: null,
                            onChange: () => {},
                            presets: tq,
                            rows: 2,
                            defaultLabel: "No color",
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "Default and presets, no Custom",
                        children: (0, n.jsx)(tA, {
                            "aria-label": "Closed palette",
                            value: null,
                            onChange: () => {},
                            presets: tq,
                            rows: 2,
                            defaultColor: t7,
                            allowCustom: !1,
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "Presets only",
                        children: (0, n.jsx)(tA, {
                            "aria-label": "Presets only",
                            value: "#3498DB",
                            onChange: () => {},
                            presets: tq,
                            rows: 2,
                            allowCustom: !1,
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "Disabled",
                        children: (0, n.jsx)(tA, {
                            "aria-label": "Disabled",
                            value: "#2ECC71",
                            onChange: () => {},
                            presets: tq,
                            rows: 2,
                            defaultColor: t9,
                            disabled: !0,
                        }),
                    }),
                ],
            }),
            (0, n.jsxs)(au, {
                title: "Sizes and rows",
                description:
                    "Tiles are md, 28 px, unless you pass size sm, 24 px, or fill, 24 to 32 px. Rows on auto uses the fewest rows that fit.",
                children: [
                    (0, n.jsx)(ac, {
                        title: "md, 520 px: two rows, each color above its deeper shade",
                        width: 552,
                        children: (0, n.jsx)(tA, {
                            "aria-label": "md 520",
                            value: null,
                            onChange: () => {},
                            presets: lN,
                            defaultColor: t9,
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "md, 320 px: more rows once a row would overflow",
                        width: 352,
                        children: (0, n.jsx)(tA, {
                            "aria-label": "md 320",
                            value: null,
                            onChange: () => {},
                            presets: lN,
                            defaultColor: t9,
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "fill, 520 px: tiles grow to at most 32 px",
                        width: 552,
                        children: (0, n.jsx)(tA, {
                            "aria-label": "Fill 520",
                            value: null,
                            onChange: () => {},
                            presets: lN,
                            defaultColor: t9,
                            fill: !0,
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "rows={1}, size sm",
                        width: 352,
                        children: (0, n.jsx)(tA, {
                            "aria-label": "One row",
                            value: "#E91E63",
                            onChange: () => {},
                            presets: tW,
                            rows: 1,
                            size: "sm",
                        }),
                    }),
                ],
            }),
            (0, n.jsxs)(au, {
                title: "Gradient mode",
                description: "The stop bar spans the rows the presets use. Prism presets have five stops.",
                children: [
                    (0, n.jsx)(ac, {
                        title: "12 presets, 520 px: two rows",
                        width: 552,
                        children: (0, n.jsx)(tA, {
                            mode: "gradient",
                            "aria-label": "Gradient two rows",
                            value: t6,
                            onChange: () => {},
                            presets: t2,
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "9 presets, 400 px: two rows, as in the design",
                        width: 432,
                        children: (0, n.jsx)(tA, {
                            mode: "gradient",
                            "aria-label": "Gradient two rows, 9 presets",
                            value: t6,
                            onChange: () => {},
                            presets: t2.slice(0, 9),
                            rows: 2,
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "One row, custom gradient selected",
                        width: 432,
                        children: (0, n.jsx)(tA, {
                            mode: "gradient",
                            "aria-label": "One row custom",
                            value: t6,
                            onChange: () => {},
                            presets: t4,
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "One row, preset selected",
                        width: 432,
                        children: (0, n.jsx)(tA, {
                            mode: "gradient",
                            "aria-label": "One row preset",
                            value: t4[0].colors,
                            onChange: () => {},
                            presets: t4,
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "Prism, custom selected",
                        width: 432,
                        children: (0, n.jsx)(tA, {
                            mode: "gradient",
                            "aria-label": "Prism custom",
                            value: t8,
                            onChange: () => {},
                            presets: t3,
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "Prism, preset selected",
                        width: 432,
                        children: (0, n.jsx)(tA, {
                            mode: "gradient",
                            "aria-label": "Prism preset",
                            value: t3[1].colors,
                            onChange: () => {},
                            presets: t3,
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "Presets only",
                        width: 432,
                        children: (0, n.jsx)(tA, {
                            mode: "gradient",
                            "aria-label": "Gradient presets only",
                            value: t4[2].colors,
                            onChange: () => {},
                            presets: t4,
                            allowCustom: !1,
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "Disabled",
                        width: 432,
                        children: (0, n.jsx)(tA, {
                            mode: "gradient",
                            "aria-label": "Gradient disabled",
                            value: t6,
                            onChange: () => {},
                            presets: t4,
                            disabled: !0,
                        }),
                    }),
                ],
            }),
            (0, n.jsxs)(au, {
                title: "ColorEditor",
                description: "The editor's optional parts, and ColorPicker without presets.",
                children: [
                    (0, n.jsx)(ac, {
                        title: "Recent colors, empty until a custom color is used",
                        width: 280,
                        children: (0, n.jsx)(tf, {
                            "aria-label": "Theme color",
                            value: "#E8A23B",
                            onChange: () => {},
                            recentColors: [],
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "No Recent row or eyedropper",
                        width: 280,
                        children: (0, n.jsx)(tf, {
                            "aria-label": "Color",
                            value: "#5865F2",
                            onChange: () => {},
                            showEyeDropper: !1,
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "ColorPicker without presets: the editor alone",
                        width: 344,
                        children: (0, n.jsx)(c.B, {
                            padding: 16,
                            fullWidth: !1,
                            style: tZ,
                            children: (0, n.jsx)(tT, {
                                "aria-label": "Editor alone",
                                value: "#E91E63",
                                onChange: () => {},
                            }),
                        }),
                    }),
                ],
            }),
            (0, n.jsxs)(au, {
                title: "ColorPickerInput",
                description: "The field's values and its error and disabled states.",
                children: [
                    (0, n.jsx)(ac, {
                        title: "Default",
                        children: (0, n.jsx)(tz, {
                            label: "Folder color",
                            value: null,
                            onChange: () => {},
                            presets: lN,
                            defaultColor: t7,
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "Named preset",
                        children: (0, n.jsx)(tz, {
                            label: "Folder color",
                            value: "#1F8B4C",
                            onChange: () => {},
                            presets: tq,
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "Custom color",
                        children: (0, n.jsx)(tz, {
                            label: "Folder color",
                            value: "#C0FFEE",
                            onChange: () => {},
                            presets: lN,
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "Error",
                        children: (0, n.jsx)(tz, {
                            label: "Folder color",
                            value: "#C0FFEE",
                            onChange: () => {},
                            presets: lN,
                            errorMessage: "Pick a darker color so the folder name stays readable.",
                        }),
                    }),
                    (0, n.jsx)(ac, {
                        title: "Disabled",
                        children: (0, n.jsx)(tz, {
                            label: "Folder color",
                            value: "#1ABC9C",
                            onChange: () => {},
                            presets: lN,
                            disabled: !0,
                        }),
                    }),
                ],
            }),
        ],
    });
}
let aM = [
        { id: "composition", label: "Composition", panel: () => (0, n.jsx)(aV, {}) },
        { id: "in-context", label: "In context", panel: () => (0, n.jsx)(ak, {}) },
        { id: "states", label: "States", panel: () => (0, n.jsx)(aE, {}) },
    ],
    aI = {
        title: "ColorPicker",
        stories: [
            {
                name: "ColorPicker",
                id: "color-picker",
                component: function (e) {
                    return (0, n.jsx)(as, { ...e }, `${e.part}-${String(e.startWithoutValue)}`);
                },
                controls: {
                    part: {
                        label: "Part",
                        type: "select",
                        defaultValue: "swatch",
                        options: [
                            { label: "ColorSwatchPicker", value: "swatch" },
                            { label: "ColorEditor", value: "editor" },
                            { label: "ColorPicker", value: "panel" },
                            { label: "ColorPickerInput", value: "input" },
                        ],
                    },
                    mode: {
                        label: "Mode",
                        type: "select",
                        defaultValue: "solid",
                        options: [
                            { label: "Solid", value: "solid" },
                            { label: "Gradient", value: "gradient" },
                        ],
                        isVisible: at,
                    },
                    gradientPresetSet: {
                        label: "Gradient presets",
                        type: "select",
                        defaultValue: "role",
                        options: [
                            { label: "12 role gradients", value: "role" },
                            { label: "5 display name gradients", value: "displayName" },
                            { label: "3 Prism presets, 5 stops", value: "prism" },
                        ],
                        isVisible: aa,
                    },
                    label: { label: "Label", type: "text", defaultValue: "Role Color", isVisible: an },
                    hideLabel: { label: "Hide label", type: "boolean", defaultValue: !1, isVisible: an },
                    ariaLabel: {
                        label: "Accessible name",
                        hint: "Names the part when there is no visible label.",
                        type: "text",
                        defaultValue: "Role Color",
                        isVisible: (e) => !an(e) || "" === e.label,
                    },
                    nameWith: {
                        label: "Name with",
                        type: "select",
                        defaultValue: "aria-label",
                        options: [
                            { label: "aria-label", value: "aria-label" },
                            { label: "aria-labelledby, on a visible heading", value: "aria-labelledby" },
                        ],
                        isVisible: ao,
                    },
                    description: {
                        label: "Description",
                        type: "text",
                        defaultValue: "Members use the color of the highest role they have on the roles list.",
                        isVisible: an,
                    },
                    layout: {
                        label: "Layout",
                        type: "select",
                        defaultValue: "vertical",
                        options: [
                            { label: "Vertical", value: "vertical" },
                            { label: "Horizontal (settings row)", value: "horizontal" },
                        ],
                        isVisible: an,
                    },
                    presetSet: {
                        label: "Presets",
                        type: "select",
                        defaultValue: "role",
                        options: [
                            { label: "20 role colors", value: "role" },
                            { label: "16 role colors", value: "sixteen" },
                            { label: "8 role colors", value: "eight" },
                            { label: "8 named colors", value: "named" },
                            { label: "No presets", value: "none" },
                        ],
                        isVisible: ai,
                    },
                    showDefault: { label: "Default tile", type: "boolean", defaultValue: !0, isVisible: ai },
                    defaultLabel: {
                        label: "Default label",
                        hint: 'Leave empty for "Default".',
                        type: "text",
                        defaultValue: "",
                        isVisible: (e) => ai(e) && !0 === e.showDefault,
                    },
                    allowCustom: { label: "Custom tile or stop bar", type: "boolean", defaultValue: !0, isVisible: at },
                    fill: {
                        label: "Fill",
                        hint: "Sizes tiles from the container width, 24 to 32 px.",
                        type: "boolean",
                        defaultValue: !1,
                        isVisible: at,
                    },
                    size: {
                        label: "Size",
                        type: "select",
                        defaultValue: "md",
                        options: tU,
                        isVisible: (e) => at(e) && !1 === e.fill,
                    },
                    popoverSize: {
                        label: "Size",
                        type: "select",
                        defaultValue: "sm",
                        options: tU,
                        isVisible: function (e) {
                            return "panel" === e.part || "input" === e.part;
                        },
                    },
                    rows: {
                        label: "Rows",
                        hint: "Auto uses the fewest rows that fit.",
                        type: "select",
                        defaultValue: "auto",
                        options: [
                            { label: "Auto", value: "auto" },
                            { label: "1", value: 1 },
                            { label: "2", value: 2 },
                            { label: "3", value: 3 },
                        ],
                        isVisible: (e) => "editor" !== e.part,
                    },
                    width: {
                        label: "Container width",
                        type: "select",
                        defaultValue: "520",
                        options: [
                            { label: "Fill the story", value: "full" },
                            { label: "520 px", value: "520" },
                            { label: "400 px", value: "400" },
                            { label: "320 px", value: "320" },
                        ],
                        isVisible: at,
                    },
                    startWithoutValue: {
                        label: "Start with no value",
                        hint: "The editor shows defaultColor until something is picked.",
                        type: "boolean",
                        defaultValue: !1,
                        isVisible: (e) => "editor" === e.part,
                    },
                    errorMessage: { label: "Error message", type: "text", defaultValue: "", isVisible: an },
                    required: { label: "Required", type: "boolean", defaultValue: !1, isVisible: an },
                    showEyeDropper: {
                        label: "Eyedropper",
                        hint: "Only where the browser supports it.",
                        type: "boolean",
                        defaultValue: !0,
                        isVisible: ar,
                    },
                    withRecentColors: { label: "Recent colors", type: "boolean", defaultValue: !0, isVisible: ar },
                    disabled: { label: "Disabled", type: "boolean", defaultValue: !1 },
                },
            },
            {
                name: "Composition, in context, and states",
                id: "color-picker-variants",
                component: function () {
                    let [e, l] = o.useState("composition");
                    return (0, n.jsxs)(c.B, {
                        gap: 16,
                        children: [
                            (0, n.jsx)(d.E, {
                                variant: "body-sm/semibold",
                                color: "text-feedback-warning",
                                children:
                                    "Experimental: imported from @discordapp/design/experimental/web, and its API may change before it moves to the stable export.",
                            }),
                            (0, n.jsx)(lp.t, {
                                "aria-label": "ColorPicker examples",
                                items: aM,
                                selectedId: e,
                                onChange: l,
                            }),
                        ],
                    });
                },
                controls: {},
            },
        ],
    };
var aR = t(311409),
    aD = t(349494),
    aA = t(6781);
let aT = [
        { label: "3 days", value: "3-days", ms: 2592e5 },
        { label: "1 day", value: "1-day", ms: 864e5 },
        { label: "5 hours", value: "5-hours", ms: 18e6 },
        { label: "10 minutes", value: "10-minutes", ms: 6e5 },
        { label: "10 seconds, to see onEnd", value: "10-seconds", ms: 1e4 },
    ],
    aB = [
        { label: "Timer", value: "timer" },
        { label: "Days left", value: "days-left" },
    ],
    aN = [
        { label: "md (large promotions)", value: "md" },
        { label: "sm (badge size)", value: "sm" },
    ],
    aP = [
        { label: "Overlay secondary", value: "overlay-secondary" },
        { label: "Overlay primary", value: "overlay-primary" },
    ];
function aL(e) {
    let {
        endsAt: l,
        appearance: t,
        size: a,
        variant: o,
        showDays: i = !1,
        showSeconds: r = !1,
        showIcon: s = !0,
        onEnd: d,
    } = e;
    return "days-left" === t
        ? (0, n.jsx)(aR.G, { endsAt: l, appearance: "days-left", size: a, variant: o, showIcon: s, onEnd: d })
        : (0, n.jsx)(aR.G, {
              endsAt: l,
              appearance: "timer",
              size: a,
              variant: o,
              showDays: i,
              showSeconds: r,
              showIcon: s,
              onEnd: d,
          });
}
function aO(e) {
    let { endTime: l, ...t } = e,
        a = (0, aD.A8)(
            aT.find((e) => {
                let { value: t } = e;
                return t === l;
            })?.ms ?? 864e5,
        ),
        [i, r] = o.useState([]);
    return (0, n.jsxs)(c.B, {
        gap: 8,
        children: [
            (0, n.jsx)(c.B, {
                direction: "horizontal",
                align: "center",
                children: (0, n.jsx)(aL, {
                    endsAt: a,
                    onEnd: function () {
                        r((e) => [...e, new Date().toLocaleTimeString()]);
                    },
                    ...t,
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
function aF(e) {
    let { children: l, onBackdrop: t = !1 } = e;
    return (0, n.jsx)(d.E, {
        variant: "body-xs/normal",
        color: t ? "none" : "text-muted",
        className: t ? aA.P : void 0,
        children: l,
    });
}
let az = {
    appearance: { label: "Appearance", type: "select", defaultValue: "timer", options: aB },
    size: { label: "Size", type: "select", defaultValue: "md", options: aN },
    variant: { label: "Color", type: "select", defaultValue: "overlay-secondary", options: aP },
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
        options: aT.map((e) => {
            let { label: l, value: t } = e;
            return { label: l, value: t };
        }),
    },
};
var a$ = t(441349);
let a_ = {
    title: "DatePicker",
    stories: [
        {
            id: "date-picker",
            name: "DatePicker",
            component: function (e) {
                let { label: l, description: t, errorMessage: a, disabled: i, required: r, showMinMax: s } = e,
                    [d, u] = o.useState((0, lv.Ec)((0, lv.Xj)())),
                    b = o.useCallback((e) => {
                        u(e);
                    }, []),
                    m = o.useCallback(() => {
                        u(null);
                    }, []),
                    h = o.useCallback(() => {
                        u((0, lv.Ec)((0, lv.Xj)()));
                    }, []),
                    f = o.useCallback(() => {
                        u((0, lC._U)("2024-12-25"));
                    }, []);
                return lk("CalendarStory")
                    ? (0, n.jsxs)(c.B, {
                          direction: "vertical",
                          gap: "md",
                          children: [
                              (0, n.jsx)(a$.l, {
                                  label: l,
                                  description: "" !== t ? t : void 0,
                                  value: d,
                                  onChange: b,
                                  disabled: i,
                                  required: r,
                                  minValue: s ? (0, lC._U)("2024-01-01") : void 0,
                                  maxValue: s ? (0, lC._U)("2024-12-31") : void 0,
                                  errorMessage: "" !== a ? a : void 0,
                                  helperText: null != d ? (0, lj.default)(d.toDate((0, lv.Xj)()), "MMMM d, yyyy") : "",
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
                                          onClick: f,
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
var aG = t(393570),
    aW = t(755357),
    aq = t(10083),
    aH = t(81466),
    aU = t(221174),
    aK = t(376887),
    aX = t(668953),
    aZ = t(881636),
    aY = t(859962);
function aQ(e) {
    let {
            value: l,
            onChange: t,
            minValue: a,
            maxValue: i,
            isDisabled: s = !1,
            isReadOnly: u = !1,
            visibleMonths: c = 1,
            className: p,
            "aria-label": b,
        } = e,
        { i18n: m, locale: h } = (0, l8.G9)(),
        f = l?.start ?? null,
        [x, y] = o.useState(f);
    return (
        o.useEffect(() => {
            y(f);
        }, [f]),
        (0, n.jsx)(aU._e, {
            value: l,
            focusedValue: x,
            onFocusChange: y,
            onChange: t,
            minValue: a,
            maxValue: i,
            isDisabled: s,
            isReadOnly: u,
            visibleDuration: { months: c },
            "aria-label": b,
            "data-mana-component": "range-calendar",
            className: r()(aY.BJ, c > 1 && aY.Q7, p),
            children: (e) =>
                (0, n.jsxs)(n.Fragment, {
                    children: [
                        (0, n.jsxs)("header", {
                            className: aY.I4,
                            children: [
                                (0, n.jsx)(ll.K, {
                                    variant: "icon-only",
                                    size: "sm",
                                    icon: aX.ChevronLargeLeftIcon,
                                    "aria-label": m.CALENDAR_PREVIOUS_MONTH_LABEL,
                                    onClick: () => e.state.focusPreviousPage(),
                                    slot: "previous",
                                }),
                                (0, n.jsx)("div", {
                                    className: aY.Wb,
                                    "aria-live": "polite",
                                    children: Array.from({ length: c }, (l, t) => {
                                        let a = e.state.visibleRange.start
                                            .add({ months: t })
                                            .toDate(e.state.timeZone)
                                            .toLocaleDateString(h, {
                                                month: "long",
                                                year: "numeric",
                                                timeZone: e.state.timeZone,
                                            });
                                        return (0, n.jsx)(
                                            d.E,
                                            { variant: "body-md/medium", color: "text-strong", children: a },
                                            t,
                                        );
                                    }),
                                }),
                                (0, n.jsx)(ll.K, {
                                    variant: "icon-only",
                                    size: "sm",
                                    icon: aZ.ChevronLargeRightIcon,
                                    onClick: () => e.state.focusNextPage(),
                                    "aria-label": m.CALENDAR_NEXT_MONTH_LABEL,
                                    slot: "next",
                                }),
                            ],
                        }),
                        (0, n.jsx)("div", {
                            className: aY.US,
                            children: Array.from({ length: c }, (e, l) =>
                                (0, n.jsx)(aK.N, { offset: { months: l }, isRangeSelection: !0 }, l),
                            ),
                        }),
                    ],
                }),
        })
    );
}
var aJ = t(341450);
function a0(e) {
    let {
            value: l,
            onChange: t,
            minValue: a,
            maxValue: o,
            placeholderValue: i,
            startName: s,
            endName: d,
            fullWidth: u = !1,
            granularity: c = "day",
            ...p
        } = e,
        { i18n: b } = (0, l8.G9)(),
        { fieldProps: m } = (0, l0.n)(p),
        { disabled: h, errorMessage: f, required: x = !1 } = m,
        y = { hasError: null != f && "" !== f },
        {
            refs: g,
            floatingStyles: v,
            isOpen: C,
            setIsOpen: j,
            context: w,
            getFloatingProps: S,
            getReferenceProps: V,
        } = (0, tj.u)({ matchReferenceWidth: !1, placement: "bottom-start" }),
        { isMounted: k, styles: E } = (0, tw.DL)(w, {
            common: (e) => {
                let { side: l } = e;
                return { transformOrigin: `${"top" === l ? "bottom" : "top"} center` };
            },
            initial: { opacity: 0.5, transform: "scaleY(0.96)" },
            duration: 100,
        }),
        M = (e) => {
            (t(e), e?.start != null && e?.end != null && j(!1));
        };
    return (0, n.jsx)(l0.D, {
        ...m,
        children: (e) =>
            (0, n.jsx)(tP.F, {
                className: u ? aJ.e2 : "minute" === c ? aJ.oU : aJ.qX,
                validation: y,
                ref: g.setReference,
                ...V(),
                children: (0, n.jsxs)(aG.Ur, {
                    id: e.controlId,
                    "aria-labelledby": e.labelId,
                    "aria-describedby": e.describedById,
                    "aria-invalid": null != e.errorMessageId,
                    "aria-errormessage": e.errorMessageId,
                    value: l,
                    onChange: M,
                    isDisabled: h,
                    isRequired: x,
                    minValue: a,
                    maxValue: o,
                    placeholderValue: i,
                    granularity: c,
                    startName: s,
                    endName: d,
                    "data-mana-component": "date-range-picker",
                    className: aJ.Nz,
                    children: [
                        (0, n.jsxs)(aW.Y, {
                            className: aJ.wO,
                            children: [
                                (0, n.jsx)(aq.J3, {
                                    slot: "start",
                                    children: (e) =>
                                        (0, n.jsx)(aq.Eu, {
                                            segment: e,
                                            className: r()(aJ.mX, e.isPlaceholder && aJ.qf),
                                        }),
                                }),
                                (0, n.jsx)("span", { className: aJ.me, "aria-hidden": "true", children: "\u2192" }),
                                (0, n.jsx)(aq.J3, {
                                    slot: "end",
                                    children: (e) =>
                                        (0, n.jsx)(aq.Eu, {
                                            segment: e,
                                            className: r()(aJ.mX, e.isPlaceholder && aJ.qf),
                                        }),
                                }),
                                (0, n.jsx)(tx.$, {
                                    className: aJ.B7,
                                    onClick: () => j(!C),
                                    "aria-label": b.DATE_INPUT_OPEN_CALENDAR_LABEL,
                                    children: (0, n.jsx)(aH.CalendarIcon, { size: "sm", color: "currentColor" }),
                                }),
                            ],
                        }),
                        C &&
                            k &&
                            (0, n.jsx)("div", {
                                ...S(),
                                ref: g.setFloating,
                                style: v,
                                className: aJ.oO,
                                children: (0, n.jsx)(lQ.n1, {
                                    contain: !0,
                                    restoreFocus: !0,
                                    children: (0, n.jsx)(lJ.lG, {
                                        "aria-label": b.DATE_INPUT_OPEN_CALENDAR_LABEL,
                                        style: E,
                                        className: aJ.r3,
                                        children: (0, n.jsx)(aQ, {
                                            value: l,
                                            onChange: M,
                                            minValue: a,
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
let a1 = {
    title: "DateRangePicker",
    stories: [
        {
            id: "date-range-picker",
            name: "DateRangePicker",
            component: function (e) {
                let { label: l, errorMessage: t, description: a, disabled: i, required: r, showMinMax: s } = e,
                    [d, u] = o.useState({
                        start: (0, lv.Ec)((0, lv.Xj)()),
                        end: (0, lv.Ec)((0, lv.Xj)()).add({ days: 7 }),
                    }),
                    b = o.useCallback((e) => {
                        u(e);
                    }, []),
                    m = o.useCallback(() => {
                        u(null);
                    }, []),
                    h = o.useCallback(() => {
                        let e = (0, lv.Ec)((0, lv.Xj)());
                        u({ start: e, end: e.add({ days: 7 }) });
                    }, []),
                    f = (0, lv.Ec)((0, lv.Xj)()),
                    x = s ? f.subtract({ weeks: 1 }) : void 0,
                    y = s ? f.add({ weeks: 2 }) : void 0;
                return lk("DateRangePickerStory")
                    ? (0, n.jsxs)(c.B, {
                          direction: "vertical",
                          gap: "md",
                          children: [
                              (0, n.jsx)(a0, {
                                  label: l,
                                  description: "" !== a ? a : void 0,
                                  value: d,
                                  onChange: b,
                                  disabled: i,
                                  required: r,
                                  errorMessage: "" !== t ? t : void 0,
                                  minValue: x,
                                  maxValue: y,
                                  helperText: (function () {
                                      if (null == d) return "";
                                      let e = (0, lj.default)(d.start.toDate((0, lv.Xj)()), "MMMM d, yyyy"),
                                          l = (0, lj.default)(d.end.toDate((0, lv.Xj)()), "MMMM d, yyyy");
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
var a2 = t(270003),
    a4 = t(691885),
    a3 = t(79800),
    a5 = t(109802),
    a6 = t(885105);
let a8 = [
        { label: "Aardvark", value: "aardvark", id: "aardvark" },
        { label: "Cat", value: "cat", id: "cat" },
        { label: "Dog", value: "dog", id: "dog" },
    ],
    a9 = [1752220, 3066993, 3447003, 0x9b59b6, 0xe91e63, 0xf1c40f, 0xe67e22, 0xe74c3c];
function a7(e) {
    let { title: l, children: t, auxiliaryContentPosition: a } = e;
    return (0, n.jsx)(l0.D, {
        disabled: !0,
        label: l,
        description: "This row is disabled at the Field level and at the control level.",
        helperText:
            "Every leaf (label, description, helper text, control) should render at a single 0.5 opacity layer.",
        auxiliaryContentPosition: a,
        children: t,
    });
}
function ne(e) {
    let { auxiliaryContentPosition: l } = e;
    return (0, n.jsxs)(c.B, {
        direction: "vertical",
        gap: 24,
        children: [
            (0, n.jsx)(a7, {
                title: "Button",
                auxiliaryContentPosition: l,
                children: (0, n.jsx)("div", {
                    children: (0, n.jsx)(p.$, { text: "Remove", variant: "critical-primary", disabled: !0 }),
                }),
            }),
            (0, n.jsx)(a7, {
                title: "TextButton",
                auxiliaryContentPosition: l,
                children: (0, n.jsx)("div", {
                    children: (0, n.jsx)(li.Q, { text: "View details", variant: "primary", disabled: !0 }),
                }),
            }),
            (0, n.jsx)(a7, {
                title: "Switch",
                auxiliaryContentPosition: l,
                children: (0, n.jsx)(lm.d, {
                    label: "Allow direct messages",
                    disabled: !0,
                    checked: !1,
                    onChange: () => {},
                }),
            }),
            (0, n.jsx)(a7, {
                title: "Checkbox",
                auxiliaryContentPosition: l,
                children: (0, n.jsx)(lI.S, {
                    label: "Accept terms",
                    disabled: !0,
                    checked: !1,
                    onChange: () => {},
                    value: "accept-terms",
                }),
            }),
            (0, n.jsx)(a7, {
                title: "InputField",
                auxiliaryContentPosition: l,
                children: (0, n.jsx)(tP.F, {
                    disabled: !0,
                    children: (0, n.jsx)(d.E, {
                        variant: "body-md/normal",
                        color: "text-subtle",
                        children: "Inner InputField content",
                    }),
                }),
            }),
            (0, n.jsx)(a7, {
                title: "Select",
                auxiliaryContentPosition: l,
                children: (0, n.jsx)(a4.l, {
                    label: "Animal",
                    hideLabel: !0,
                    options: a8,
                    selectionMode: "single",
                    onSelectionChange: () => {},
                    disabled: !0,
                }),
            }),
            (0, n.jsx)(a7, {
                title: "CopyInput",
                auxiliaryContentPosition: l,
                children: (0, n.jsx)(a5.e, {
                    value: "https://discord.gg/disabled-example",
                    supportsCopy: !0,
                    onCopy: () => {},
                    disabled: !0,
                }),
            }),
            (0, n.jsx)(a7, {
                title: "ColorPicker",
                auxiliaryContentPosition: l,
                children: (0, n.jsx)(a3._S, {
                    defaultColor: a9[0],
                    customColor: null,
                    colors: a9,
                    value: a9[0],
                    disabled: !0,
                    onChange: () => {},
                    renderDefaultButton: (e) => (0, n.jsx)(a3.Jg, { ...e }),
                    renderCustomButton: (e) => (0, n.jsx)(a3.N5, { ...e }),
                }),
            }),
            (0, n.jsx)(a7, {
                title: "TextInput",
                auxiliaryContentPosition: l,
                children: (0, n.jsx)(eK.k, {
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
let nl = {
    title: "Forms",
    stories: [
        {
            name: "FieldSet",
            id: "fieldset",
            component: function (e) {
                let { label: l } = e;
                return (0, n.jsx)("div", {
                    children: (0, n.jsxs)(a2.n, {
                        label: "" === l ? void 0 : l,
                        children: [
                            (0, n.jsx)(eK.k, { label: "First Name" }),
                            (0, n.jsx)(eK.k, { label: "Last Name" }),
                            (0, n.jsx)(eK.k, { label: "Address" }),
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
                let { description: l, ...t } = e;
                return (0, n.jsx)("div", {
                    children: (0, n.jsx)(l0.D, {
                        ...t,
                        description: "" === l ? void 0 : l,
                        icon: t.showIcon ? K.LockIcon : void 0,
                        children: (0, n.jsx)("div", {
                            className: a6.q,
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
            component: ne,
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
                return (0, n.jsx)(ne, { auxiliaryContentPosition: "under-label" });
            },
        },
    ],
};
var nt = t(520923),
    na = t(318254),
    nn = t(780338),
    no = t(340975);
function ni(e) {
    return "status" === e.variant;
}
function nr(e) {
    return "promotion" === e.variant;
}
function ns(e) {
    return ni(e) && "connected" === e.type;
}
function nd(e) {
    return "" !== e.primaryAction;
}
function nu(e) {
    return nr(e) && !0 === e.countdown;
}
function nc(e) {
    return nu(e) && "timer" === e.countdownAppearance;
}
function np(e) {
    let { config: l } = e,
        t = null != (0, no.XP)(),
        a = (0, no.dR)();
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
                        children: t
                            ? "Design preview: showing in the app"
                            : "Design preview: show this banner across the app",
                    }),
                    (0, n.jsx)(p.$, {
                        text: t ? "Update in app" : "Enable in app",
                        variant: "primary",
                        size: "sm",
                        onClick: () => (0, no.nh)(l),
                    }),
                    t ? (0, n.jsx)(p.$, { text: "Disable", variant: "secondary", size: "sm", onClick: no.aL }) : null,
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
                        disabled: a,
                        onClick: () => (0, no.nb)(l),
                    }),
                    t
                        ? (0, n.jsx)(p.$, {
                              text: "Hide in app",
                              variant: "secondary",
                              size: "sm",
                              disabled: a,
                              onClick: no.MF,
                          })
                        : null,
                ],
            }),
            t && a
                ? (0, n.jsx)(d.E, {
                      variant: "body-xs/normal",
                      color: "text-muted",
                      children: "Hidden in the app while a more important notice is showing.",
                  })
                : null,
        ],
    });
}
function nb(e) {
    let { children: l } = e;
    return (0, n.jsx)(d.E, { variant: "body-sm/semibold", color: "text-subtle", children: l });
}
let nm = {
        title: "Spend your Orbs for less in the Shop",
        message: "until the sale ends, with 30% off avatar decorations and profile effects.",
        primaryAction: { text: "Visit the Shop", onClick: () => {} },
        onDismiss: () => {},
    },
    nh = {
        title: "Get a year of Nitro for 30% off",
        message: "until the Black Friday sale ends, with HD streaming and custom profiles included.",
        primaryAction: { text: "Get Nitro", onClick: () => {} },
        onDismiss: () => {},
    },
    nf = [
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
function nx() {
    let e = (0, aD.A8)(),
        l = (0, aD.A8)(aD.s8);
    return (0, n.jsxs)(c.B, {
        gap: 12,
        children: [
            (0, n.jsx)(nb, { children: "Countdowns on time-limited promotions" }),
            nf.map((l) => {
                let { label: t, render: a, leadingAccessory: o } = l;
                return (0, n.jsxs)(
                    c.B,
                    {
                        gap: 8,
                        children: [
                            (0, n.jsx)(d.E, { variant: "body-xs/normal", color: "text-muted", children: t }),
                            (0, n.jsx)(nt.q, {
                                variant: "promotion",
                                type: "expressive",
                                leadingAccessory: o ?? (0, n.jsx)(na.OrbsIcon, { size: "sm", color: "currentColor" }),
                                countdown: a(e),
                                ...nm,
                            }),
                            (0, n.jsx)(nt.q, {
                                variant: "promotion",
                                type: "nitro",
                                leadingAccessory:
                                    o ?? (0, n.jsx)(X.NitroWheelIcon, { size: "refresh_sm", color: "currentColor" }),
                                countdown: a(e),
                                ...nh,
                            }),
                        ],
                    },
                    t,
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
                    [nf[0], nf[2]].map((e) => {
                        let { label: t, render: a } = e;
                        return (0, n.jsx)(
                            nt.q,
                            {
                                variant: "promotion",
                                type: "expressive",
                                leadingAccessory: (0, n.jsx)(na.OrbsIcon, { size: "sm", color: "currentColor" }),
                                countdown: a(l),
                                ...nm,
                            },
                            t,
                        );
                    }),
                ],
            }),
        ],
    });
}
let ny = [
        { label: "Critical", value: "critical" },
        { label: "Warning", value: "warning" },
        { label: "Info", value: "info" },
        { label: "Connected", value: "connected" },
    ],
    ng = [
        { label: "Expressive", value: "expressive" },
        { label: "Nitro", value: "nitro" },
    ],
    nv = [
        { label: "None", value: "none" },
        { label: "Icon", value: "icon" },
        { label: "Image (16:9)", value: "image" },
        { label: "Wide image", value: "wide-image" },
    ],
    nC = [
        { label: "Voice", value: "voice" },
        { label: "Video", value: "video" },
        { label: "Stage", value: "stage" },
    ],
    nj = {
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
            options: [...ny, ...ng],
            getOptions: (e) => (nr(e) ? ng : ny),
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
            options: [...nv, ...nC],
            getOptions: (e) => (ns(e) ? nC : nv),
            isVisible: (e) => nr(e) || "info" === e.type || ns(e),
        },
        dismissible: {
            label: "Dismissible",
            hint: "Only critical banners can turn this off.",
            type: "boolean",
            defaultValue: !0,
            isVisible: (e) => ni(e) && "critical" === e.type,
        },
        primaryAction: { label: "Primary button", hint: "Leave empty for no buttons.", type: "text", defaultValue: "" },
        primaryActionIcon: { label: "Primary button icon", type: "boolean", defaultValue: !1, isVisible: nd },
        secondaryAction: { label: "Secondary button", type: "text", defaultValue: "", isVisible: nd },
        actionLoading: { label: "Primary button loading", type: "boolean", defaultValue: !1, isVisible: nd },
        countdown: {
            label: "Countdown",
            hint: "A time-limited offer timer.",
            type: "boolean",
            defaultValue: !1,
            isVisible: nr,
        },
        countdownAppearance: {
            label: "Countdown style",
            type: "select",
            defaultValue: "timer",
            options: [
                { label: "Timer", value: "timer" },
                { label: "Days left", value: "days-left" },
            ],
            isVisible: nu,
        },
        countdownShowDays: {
            label: "Countdown days",
            hint: "Splits days out of the hours.",
            type: "boolean",
            defaultValue: !1,
            isVisible: nc,
        },
        countdownShowSeconds: { label: "Countdown seconds", type: "boolean", defaultValue: !1, isVisible: nc },
    };
var nw = t(329921),
    nS = t(821609),
    nV = t(35481);
let nk = ["primary", "notification", "neutral", "active"],
    nE = ["xs", "sm", "md", "lg"];
function nM() {
    return (0, n.jsxs)("div", {
        className: nV.Vg,
        children: [
            (0, n.jsx)("span", {}),
            nE.map((e) => (0, n.jsx)(d.E, { variant: "body-xs/semibold", color: "text-subtle", children: e }, e)),
            nk.map((e) =>
                (0, n.jsxs)(
                    o.Fragment,
                    {
                        children: [
                            (0, n.jsx)(d.E, { variant: "body-xs/semibold", color: "text-subtle", children: e }),
                            nE.map((l) =>
                                (0, n.jsx)(
                                    "span",
                                    { className: nV.Hn, children: (0, n.jsx)(nw.N, { variant: e, size: l }) },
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
let nI = {
    title: "Indicator Dot",
    stories: [
        {
            name: "Indicator Dot",
            id: "indicator-dot",
            component: function (e) {
                let { variant: l, size: t, cutout: a, ariaLabel: o } = e;
                return (0, n.jsx)(nw.N, {
                    variant: l,
                    size: t,
                    cutout: "none" === a ? void 0 : a,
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
                    className: nV.XP,
                    children: [$.NJ.LIGHT, $.NJ.DARK].map((e) =>
                        (0, n.jsx)(
                            nS.N,
                            {
                                theme: e,
                                children: (e) =>
                                    (0, n.jsx)("div", { className: r()(e, nV.MT), children: (0, n.jsx)(nM, {}) }),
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
var nR = t(146587);
let nD = {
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
var nA = t(935063),
    nT = t(307301),
    nB = t(683438),
    nN = t(103557),
    nP = t(404778),
    nL = t(34011),
    nO = t(193885),
    nF = t(584454);
let nz = [
        { id: "strength", label: "Strength", icon: nA.AtIcon },
        { id: "wisdom", label: "Wisdom", icon: { type: "role", color: b.A.unsafe_rawColors.BRAND_500.css } },
        { id: "charisma", label: "Charisma" },
        { id: "intelligence", label: "Intelligence" },
        { id: "dexterity", label: "Dexterity" },
        { id: "constitution", label: "Constitution" },
    ],
    n$ = {
        title: "Input Components",
        stories: [
            {
                name: "TextInput",
                component: function (e) {
                    let { leading: l, trailing: t, ...a } = e,
                        [i, r] = o.useState(""),
                        [s, d] = o.useState(nz),
                        u = o.useCallback(
                            (e) => {
                                d(s.filter((l) => !e.has(l.id)));
                            },
                            [s],
                        );
                    return (0, n.jsxs)(c.B, {
                        gap: 16,
                        children: [
                            (0, n.jsx)(eK.k, {
                                ...a,
                                value: i,
                                onChange: r,
                                leading: (function (e) {
                                    switch (e) {
                                        case "tags":
                                            return { type: "tags", label: "Tags", items: s, onRemove: u };
                                        case "icon":
                                            return { icon: nA.AtIcon, onClick: $.tE, "aria-label": "At" };
                                        case "text":
                                            return "https://discord.gg/";
                                        default:
                                            return;
                                    }
                                })(l),
                                trailing:
                                    "icon" === t
                                        ? { icon: nT.PlusSmallIcon, onClick: $.tE, "aria-label": "At" }
                                        : void 0,
                                maxLength: 500,
                            }),
                            "tags" === l
                                ? (0, n.jsx)(p.$, {
                                      text: "Reset Tags",
                                      size: "sm",
                                      variant: "secondary",
                                      onClick: () => d(nz),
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
                    let [l, t] = o.useState("");
                    return (0, n.jsx)(nB.I, {
                        ...e,
                        query: l,
                        onChange: t,
                        onClear: e.clearable ? () => t("") : void 0,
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
                    let [l, t] = o.useState("");
                    return (0, n.jsx)(nN.f, { ...e, value: l, onChange: t });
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
                    let { error: l, layout: t, maxRows: a, multiline: i, showAccessory: r, size: s, ...u } = e,
                        [b, m] = o.useState("Name"),
                        [h, f] = o.useState(null),
                        [x, y] = o.useState(0),
                        g = (0, n.jsx)(nL.w, {
                            ...u,
                            label: "Editable text",
                            error: "" === l ? void 0 : l,
                            maxRows: i ? a : void 0,
                            multiline: i,
                            onChange: m,
                            onCommit: f,
                            size: "content" === s ? void 0 : s,
                            trailing: r
                                ? {
                                      icon: nO.PaintbrushThinIcon,
                                      "aria-label": "Example accessory",
                                      onClick: () => y((e) => e + 1),
                                  }
                                : void 0,
                            value: b,
                        }),
                        v = (0, n.jsx)(d.E, { variant: "body-sm/normal", children: "Neighbor" });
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
                            "block" === t
                                ? (0, n.jsxs)("div", { children: [g, v] })
                                : (0, n.jsxs)(c.B, {
                                      direction: "row" === t ? "horizontal" : "vertical",
                                      align: "row" === t ? "start" : "stretch",
                                      children: [g, v],
                                  }),
                            (0, n.jsx)(d.E, {
                                variant: "body-sm/normal",
                                role: "status",
                                children: null == h ? "No commits" : `Last committed value: ${JSON.stringify(h)}`,
                            }),
                            r
                                ? (0, n.jsxs)(d.E, { variant: "body-sm/normal", children: ["Accessory clicks: ", x] })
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
                    let [l, t] = o.useState(0);
                    return (0, n.jsx)(nF.Q, { ...e, value: l, onChange: t });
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
                            hideLabel: t,
                            description: a,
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
                            hideLabel: t,
                            description: a,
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
                            (0, n.jsxs)(a2.n, {
                                label: "Text Input",
                                children: [
                                    (0, n.jsx)(eK.k, { ...h }),
                                    (0, n.jsx)(eK.k, { ...h, clearable: !0 }),
                                    (0, n.jsx)(eK.k, {
                                        ...h,
                                        leading: { icon: nA.AtIcon, onClick: $.tE, "aria-label": "At" },
                                    }),
                                    (0, n.jsx)(eK.k, { ...h, leading: nA.AtIcon }),
                                    (0, n.jsx)(eK.k, { ...h, leading: "https://discord.gg/" }),
                                    (0, n.jsx)(eK.k, {
                                        ...h,
                                        trailing: { icon: nA.AtIcon, onClick: $.tE, "aria-label": "At" },
                                    }),
                                    (0, n.jsx)(eK.k, { ...h, trailing: nA.AtIcon }),
                                    (0, n.jsx)(eK.k, {
                                        ...h,
                                        leading: { type: "tags", label: "Tags", items: nz.slice(0, 3) },
                                    }),
                                ],
                            }),
                            (0, n.jsx)(nP.c, {}),
                            (0, n.jsxs)(a2.n, {
                                label: "Search Bar",
                                children: [
                                    (0, n.jsx)(nB.I, { query: d, onChange: $.tE, disabled: r, placeholder: s }),
                                    (0, n.jsx)(nB.I, {
                                        query: d,
                                        onChange: $.tE,
                                        size: "sm",
                                        disabled: r,
                                        placeholder: s,
                                    }),
                                ],
                            }),
                            (0, n.jsx)(nP.c, {}),
                            (0, n.jsx)(a2.n, { label: "Text Area", children: (0, n.jsx)(nN.f, { ...h }) }),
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
var n_ = t(3265),
    nG = t(224640),
    nW = t(430993),
    nq = t(276293),
    nH = t(189213),
    nU = t(890497),
    nK = t(772707),
    nX = t(347704),
    nZ = t(192308),
    nY = t(116833),
    nQ = t(521489),
    nJ = t(314116);
let n0 = "/assets/f66ae7bb8510ab4f.svg";
function n1() {
    return (0, n.jsx)(d.E, {
        variant: "body-sm/normal",
        color: "text-subtle",
        children: "Lost access to your radness? Talk to your radness provider to refresh your aura.",
    });
}
function n2(e) {
    let { setIsSafetyAccepted: l, setIsHelmetSelected: t } = e,
        [a, i] = o.useState([]),
        r = [
            { label: "I am wearing a helmet", value: "helmet" },
            { label: "I know where to find my personal flotation device", value: "pfd" },
            { label: "I completed the safety training", value: "training" },
        ];
    return (
        o.useEffect(() => {
            (l(a.length === r.length), t(a.includes("helmet")));
        }, [a, r.length, l, t]),
        (0, n.jsx)(lD.$, { label: "Safety checklist", options: r, selectedValues: a, onChange: i })
    );
}
function n4(e) {
    let { setIsPasscodeValid: l } = e,
        [t, a] = o.useState("");
    return (0, n.jsx)(eK.k, {
        placeholder: "Enter your passcode...",
        value: t,
        onChange: function (e) {
            (a(e), l(e.length > 0));
        },
    });
}
function n3(e) {
    let {
            callbackDelay: l,
            failOnNext: t,
            failOnComplete: a,
            onCompleteAlert: i,
            onNextAlert: r,
            customErrorNotice: s,
            errorNoticeType: d,
            ...u
        } = e,
        [c, p] = o.useState("intro"),
        [b, m] = o.useState(!1),
        [h, f] = o.useState(!1),
        [x, y] = o.useState(!1),
        [g, v] = o.useState(null),
        C = o.useCallback(async () => {
            if (
                (v(null),
                l > 0 && (await new Promise((e) => setTimeout(e, 1e3 * l))),
                r && alert("onNext callback fired"),
                t)
            ) {
                if ("" !== s.trim())
                    return (v({ message: s, type: d, role: "critical" === d ? "alert" : "status" }), !1);
                throw Error("onNext failed");
            }
            return !0;
        }, [l, t, r, s, d]),
        j = o.useCallback(async () => {
            if (
                (v(null),
                l > 0 && (await new Promise((e) => setTimeout(e, 1e3 * l))),
                i && alert("onComplete callback fired"),
                a)
            ) {
                if ("" !== s.trim())
                    throw (
                        v({ message: s, type: d, role: "critical" === d ? "alert" : "status" }), Error("Custom error")
                    );
                throw Error("onComplete failed");
            }
        }, [l, a, i, s, d]),
        w = [
            {
                stepKey: "intro",
                modalProps: {
                    title: "Verify radness",
                    subtitle: "To verify your radness, we need to ask you a few deep and personal questions.",
                    notice: g ?? void 0,
                },
                body: (0, n.jsx)(n1, {}),
                nextButtonProps: { text: "Verify" },
                onNext: C,
            },
            {
                stepKey: "safety",
                modalProps: {
                    title: "Safety first",
                    subtitle:
                        "Before we get started verifying your radness, we need to make sure you're safe and sound.",
                    notice:
                        null != g
                            ? g
                            : x
                              ? {
                                    message: "Great job, helmets are important for protecting your brain!",
                                    type: "warning",
                                    role: "status",
                                }
                              : void 0,
                },
                body: (0, n.jsx)(n2, { setIsSafetyAccepted: m, setIsHelmetSelected: y }),
                nextEnabled: b,
                onNext: C,
            },
            {
                stepKey: "passcode",
                modalProps: {
                    title: "Enter passcode",
                    subtitle: "Enter your passcode to complete the radness verification process.",
                    notice: g ?? void 0,
                },
                body: (0, n.jsx)(n4, { setIsPasscodeValid: f }),
                nextButtonProps: { text: "Verify passcode" },
                nextEnabled: h,
            },
        ],
        S = w.slice(1).map((e) => e.stepKey);
    return (0, n.jsx)(nX.t, { steps: w, currentStepKey: c, numberedSteps: S, onStepChange: p, onComplete: j, ...u });
}
let n5 = {
    title: "Modal",
    stories: [
        {
            name: "Modal",
            id: "modal",
            docs: "https://design.discord.tools/components/web/modals/modal",
            component: function (e) {
                let { showPreview: l, showInput: t, subtitleIcon: a, ...o } = e,
                    i = a ? { text: o.subtitle ?? "Default subtitle", leadingIcon: nq.TextIcon } : o.subtitle;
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
                                (0, nZ.qf)(
                                    (e) =>
                                        (0, n.jsx)(nH.a, {
                                            ...e,
                                            ...o,
                                            title: o.title,
                                            subtitle: i,
                                            input: t
                                                ? (0, n.jsx)(nB.I, {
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
                                                    (0, n.jsx)(nU.Z, {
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
                                                    (0, n.jsx)(eK.k, {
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
                let { cancelText: l, confirmDelay: t, confirmError: a, subtitle: i, formatSubtitle: r, ...s } = e,
                    u = o.useMemo(
                        () =>
                            r
                                ? (function (e) {
                                      let l,
                                          t = [],
                                          a = 0,
                                          o = /\*\*(.+?)\*\*/g,
                                          i = 0;
                                      for (; null !== (l = o.exec(e));)
                                          (l.index > a && t.push(e.substring(a, l.index)),
                                              t.push((0, n.jsx)("strong", { children: l[1] }, i++)),
                                              (a = o.lastIndex));
                                      return (a < e.length && t.push(e.substring(a)), t.length > 0 ? t : e);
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
                                (0, nJ.A)({
                                    ...s,
                                    subtitle: u,
                                    cancelText: "" === l ? void 0 : l,
                                    onConfirm: async (e) => {
                                        try {
                                            if ((await new Promise((e) => setTimeout(e, 1e3 * t)), a))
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
                let { graphic: l, subtitleIcon: a, ...i } = e,
                    r = a ? { text: i.subtitle ?? "Default subtitle", leadingIcon: nq.TextIcon } : i.subtitle,
                    s = o.useMemo(() => {
                        switch (l) {
                            case 0:
                                return { type: "image", src: n0 };
                            case 1:
                                return {
                                    type: "lottie",
                                    lottie: () => t.e(995947).then(t.t.bind(t, 604902, 19)),
                                    aspectRatio: "6/4",
                                };
                            case 2:
                                return { type: "rive", rive: n_.Q };
                            case 3:
                                return {
                                    type: "video",
                                    src: "https://cdn.discordapp.com/assets/content/06fafa729efafb6235e0ee9df9482566fa9e74b96a792a9265dca70113c71ab7.webm",
                                    fallbackImageSrc: n0,
                                    loop: !0,
                                    loopAt: 2.5,
                                };
                            case 4:
                                return {
                                    type: "dynamic",
                                    component: nY.DynamicGraphicComponent.DEMO,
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
                                (0, nZ.qf)(
                                    (e) =>
                                        (0, n.jsx)(nK.k, {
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
                let { dynamicText: l, ...a } = e,
                    o = {
                        type: "dynamic",
                        component: nY.DynamicGraphicComponent.DEMO,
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
                                (0, nZ.mM)(
                                    async () => {
                                        let { ExpressiveModal: e } = await t.e(304823).then(t.bind(t, 158954));
                                        return (l) =>
                                            (0, n.jsx)(e, {
                                                ...l,
                                                ...a,
                                                title: a.title,
                                                subtitle: a.subtitle,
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
                                    { dismissable: a.dismissable },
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
                                (0, nZ.qf)((e) =>
                                    (0, n.jsx)(nQ.N, {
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
                    failOnNext: t,
                    failOnComplete: a,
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
                                (0, nZ.qf)((e) =>
                                    (0, n.jsx)(n3, {
                                        ...e,
                                        callbackDelay: l,
                                        failOnNext: t,
                                        failOnComplete: a,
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
                let { dismissable: l, tallContent: t, ...a } = e;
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
                                (0, nZ.qf)(
                                    (e) =>
                                        (0, n.jsx)(nG.d, {
                                            ...e,
                                            ...a,
                                            "aria-label": "Base Modal Example",
                                            children: (0, n.jsx)(nW.c, {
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
                                                        t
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
var n6 = t(895607),
    n8 = t.n(n6),
    n9 = t(43105),
    n7 = t(206248),
    oe = t(566345),
    ol = t(499462),
    ot = t(913183),
    oa = t(916845),
    on = t(627330),
    oo = t(489387);
function oi(e) {
    let {
            steps: l,
            caretConfig: t = { align: "center" },
            size: a = "md",
            onStepChange: i,
            onRequestClose: s,
            popoverRef: u,
            shouldShow: c,
            position: b,
            ...m
        } = e,
        [h, f] = o.useState(0);
    (o.useEffect(() => {
        c && f(0);
    }, [c]),
        o.useEffect(() => {
            i?.(h);
        }, [h, i]));
    let x = l[h],
        y = h + 1 === l.length,
        g = o.useCallback(() => {
            (x?.onCta?.(), y ? s?.() : f((e) => e + 1));
        }, [x, y, s]),
        v = o.useCallback(() => {
            s?.();
        }, [s]),
        C = o.useCallback(() => {
            s?.();
        }, [s]);
    if (!c || null == x) return null;
    let j = {
            text: x.action?.text ?? (y ? nR.intl.string(nR.t.i4jeWR) : nR.intl.string(nR.t.PDTjLN)),
            variant: x.action?.variant ?? "primary",
            onClick: g,
            ...x.action,
        },
        w = {
            targetElementRef: m.targetElementRef,
            hasVideo: m.hasVideo,
            scrollBehavior: m.scrollBehavior,
            position: b,
            shouldShow: c,
            onRequestClose: v,
            gradientColor: x.gradientColor,
            caretConfig: t,
            ...("edge" === m.alignmentStrategy
                ? { alignmentStrategy: "edge", align: m.align }
                : { alignmentStrategy: "trigger-center" }),
        };
    return (0, n.jsx)(ol.x0, {
        ...w,
        children: (0, n.jsxs)("div", {
            ref: u,
            children: [
                (0, n.jsx)(oa.q, { onClick: C, variant: null != x.gradientColor ? "color-mix" : void 0 }),
                null != x.graphic &&
                    (0, n.jsx)("div", {
                        className: r()(oo.graphic, { [oo[`graphic--${a}`]]: null != a }),
                        children: (0, n.jsx)(oe.v, { ...(0, ol.ss)(x.graphic, a) }),
                    }),
                (0, n.jsx)(on.D, { title: x.title, body: x.body, badge: x.badge, textLink: x.textLink }),
                (0, n.jsx)("div", {
                    className: oo.actionBar,
                    children: (0, n.jsxs)("div", {
                        className: oo.multistepActionLayout,
                        children: [
                            (0, n.jsx)(d.E, {
                                variant: "body-xs/normal",
                                className: oo.multistepIndicator,
                                children: nR.intl.formatToPlainString(nR.t.rO31eY, {
                                    count: h + 1,
                                    totalSteps: l.length,
                                }),
                            }),
                            (0, n.jsx)(p.$, { size: "sm", ...j }),
                        ],
                    }),
                }),
                (0, n.jsx)(ot.F, {}),
            ],
        }),
    });
}
var or = t(217838);
let os = {
    title: "Popover",
    stories: [
        {
            name: "Popover",
            id: "popover",
            docs: "https://design.discord.tools/components/web/popover",
            component: function (e) {
                let {
                        showAsset: l,
                        showActions: t,
                        showTextLink: a,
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
                            n9.A,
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
                                                  : or.A,
                                      }
                                    : void 0,
                                caretConfig: { align: i },
                                actions: t ? [{ text: "Close", onClick: () => m(!1) }] : void 0,
                                textLink: a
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
                let { showActions: l, previewUrl: t, assetUrl: a, ...i } = e,
                    [r, s] = o.useState(!1),
                    d = o.useRef(null);
                return (0, n.jsxs)("div", {
                    children: [
                        (0, n.jsx)(
                            n7.H,
                            {
                                ...i,
                                targetElementRef: d,
                                shouldShow: r,
                                onRequestClose: () => s(!1),
                                title: "Video Popover Demo",
                                body: "Click the video to view it in the media viewer!",
                                assetUrl: a,
                                previewUrl: n8()(t) ? void 0 : t,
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
                let { showExpressive: l, ...t } = e,
                    [a, i] = o.useState(!1),
                    r = o.useRef(null),
                    s = [
                        {
                            title: "Welcome to the Feature!",
                            body: "This is the first step of our multi-step introduction.",
                            asset: (0, n.jsx)("img", { src: or.A, alt: "Step 1" }),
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
                            asset: (0, n.jsx)("img", { src: or.A, alt: "Step 3" }),
                            action: { text: "Get Started", variant: l ? "expressive" : void 0 },
                            gradientColor: "nitro-pink",
                            textLink: { text: "Learn More", link: "https://discord.com", external: !0 },
                        },
                    ];
                return (0, n.jsxs)("div", {
                    children: [
                        (0, n.jsx)(
                            oi,
                            {
                                ...t,
                                targetElementRef: r,
                                shouldShow: a,
                                onRequestClose: () => i(!1),
                                steps: s,
                                caretConfig: { align: "center" },
                                onStepChange: () => {},
                            },
                            t.position,
                        ),
                        (0, n.jsx)(p.$, {
                            variant: "primary",
                            text: "Show Multi-Step",
                            buttonRef: r,
                            onClick: () => i(!a),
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
var od = t(911608);
let ou = {
        title: "ProgressBar",
        stories: [
            {
                name: "ProgressBar",
                id: "progress-bar",
                component: function (e) {
                    let { value: l, isIndeterminate: t, size: a, animate: o, valueLabel: i, ariaLabel: r } = e,
                        s = "" !== i ? i : void 0,
                        d = "" !== r ? r : "Progress";
                    return t
                        ? (0, n.jsx)(od.z, { isIndeterminate: !0, size: a, animate: o, valueLabel: s, "aria-label": d })
                        : (0, n.jsx)(od.z, { value: l, size: a, animate: o, valueLabel: s, "aria-label": d });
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
    oc = {
        title: "RadioGroup",
        stories: [
            {
                id: "radiogroup",
                name: "RadioGroup",
                component: function (e) {
                    let {
                            disabled: l,
                            optionCount: t,
                            label: a,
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
                                        leadingIcon: s ? lM.CircleInformationIcon : void 0,
                                        disabled: !u && void 0,
                                    },
                                    {
                                        name: null != i ? `${i} 2` : "Option 2",
                                        value: "option2",
                                        desc: null == r || "" === r ? void 0 : r,
                                        leadingIcon: s ? lM.CircleInformationIcon : void 0,
                                        disabled: !!u || void 0,
                                    },
                                    {
                                        name: null != i ? `${i} 3` : "Option 3",
                                        value: "option3",
                                        desc: null == r || "" === r ? void 0 : r,
                                        leadingIcon: s ? lM.CircleInformationIcon : void 0,
                                        disabled: !u && void 0,
                                    },
                                    {
                                        name: null != i ? `${i} 4` : "Option 4",
                                        value: "option4",
                                        desc: null == r || "" === r ? void 0 : r,
                                        leadingIcon: s ? lM.CircleInformationIcon : void 0,
                                        disabled: !!u || void 0,
                                    },
                                    {
                                        name: null != i ? `${i} 5` : "Option 5",
                                        value: "option5",
                                        desc: null == r || "" === r ? void 0 : r,
                                        leadingIcon: s ? lM.CircleInformationIcon : void 0,
                                        disabled: !u && void 0,
                                    },
                                ].slice(0, Math.max(1, Math.min(5, t))),
                            [t, i, r, s, u],
                        ),
                        f = o.useCallback((e) => {
                            m(e);
                        }, []),
                        x = o.useCallback(() => {
                            h.length > 0 && m(h[0].value);
                        }, [h]),
                        y = o.useCallback(() => {
                            h.length > 0 && m(h[h.length - 1].value);
                        }, [h]),
                        g = o.useCallback(() => {
                            m(void 0);
                        }, []);
                    return (0, n.jsxs)(c.B, {
                        direction: "vertical",
                        gap: "md",
                        children: [
                            (0, n.jsx)(lb.z, { value: b, label: a, onChange: f, options: h, disabled: l }),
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
                                        onClick: x,
                                        disabled: l || 0 === h.length,
                                    }),
                                    (0, n.jsx)(p.$, {
                                        variant: "secondary",
                                        size: "sm",
                                        text: "Select Last",
                                        onClick: y,
                                        disabled: l || 0 === h.length,
                                    }),
                                    (0, n.jsx)(p.$, {
                                        variant: "primary",
                                        size: "sm",
                                        text: "Clear",
                                        onClick: g,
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
    op = {
        title: "RangeCalendar",
        stories: [
            {
                id: "range-calendar",
                name: "RangeCalendar",
                component: function (e) {
                    let { disabled: l, readOnly: t, showMinMax: a } = e,
                        [i, r] = o.useState({
                            start: (0, lv.Ec)((0, lv.Xj)()),
                            end: (0, lv.Ec)((0, lv.Xj)()).add({ days: 7 }),
                        }),
                        s = o.useCallback((e) => {
                            r(e);
                        }, []),
                        u = o.useCallback(() => {
                            r(null);
                        }, []),
                        b = o.useCallback(() => {
                            let e = (0, lv.Ec)((0, lv.Xj)());
                            r({ start: e, end: e.add({ days: 7 }) });
                        }, []),
                        m = o.useCallback(() => {
                            r({ start: (0, lC._U)("2024-12-01"), end: (0, lC._U)("2024-12-31") });
                        }, []);
                    if (!lk("RangeCalendarStory"))
                        return (0, n.jsx)(lS.w, {
                            type: "critical",
                            message:
                                "This component is experimental and only available behind the 2025-10-mana-date-inputs experiment. Do not use this in production yet.",
                            role: "none",
                        });
                    function h(e) {
                        return null == e ? "None" : (0, lj.default)(e.toDate((0, lv.Xj)()), "MMMM d, yyyy");
                    }
                    return (0, n.jsxs)(c.B, {
                        direction: "vertical",
                        gap: "md",
                        children: [
                            (0, n.jsx)(aQ, {
                                value: i,
                                onChange: s,
                                isDisabled: l,
                                isReadOnly: t,
                                minValue: a ? (0, lC._U)("2024-01-01") : void 0,
                                maxValue: a ? (0, lC._U)("2024-12-31") : void 0,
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
                                        disabled: l || t,
                                    }),
                                    (0, n.jsx)(p.$, {
                                        variant: "secondary",
                                        size: "sm",
                                        text: "This Week",
                                        onClick: b,
                                        disabled: l || t,
                                    }),
                                    (0, n.jsx)(p.$, {
                                        variant: "secondary",
                                        size: "sm",
                                        text: "December",
                                        onClick: m,
                                        disabled: l || t,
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
var ob = t(174888),
    om = t(272318);
let oh = Object.entries(ob)
    .filter((e) => {
        let l = e[1];
        return "function" == typeof l && "riveSrc" in l;
    })
    .map((e) => {
        let [l, t] = e;
        return { name: l, Component: t };
    })
    .sort((e, l) => e.name.localeCompare(l.name));
var of = t(941030),
    ox = t(715022),
    oy = t(873200),
    og = t(379649);
let ov = [
        { label: "Aardvark", value: "aardvark", id: "aardvark", description: "This is an aardvark" },
        { label: "Cat", value: "cat", id: "cat", description: "This is a cat" },
        { label: "Dog", value: "dog", id: "dog" },
        { label: "Kangaroo", value: "kangaroo", id: "kangaroo", description: "This is a kangaroo" },
        { label: "Panda", value: "panda", id: "panda" },
        { label: "Snake", value: "snake", id: "snake", disabled: !0 },
    ],
    oC = [
        {
            label: "Aardvark",
            value: "aardvark",
            id: "aardvark",
            leading: nq.TextIcon,
            trailing: { type: "badge", badgeType: "new" },
            description: "This is an aardvark",
        },
        { label: "Cat", value: "cat", id: "cat", leading: nq.TextIcon, trailing: "20m", description: "This is a cat" },
        { label: "Dog", value: "dog", id: "dog", leading: nq.TextIcon },
        { label: "Kangaroo", value: "kangaroo", id: "kangaroo", leading: { type: "image", src: og } },
        { label: "Panda", value: "panda", id: "panda", leading: { type: "avatar", src: og } },
        { label: "Snake", value: "snake", id: "snake", leading: nq.TextIcon, disabled: !0 },
    ],
    oj = [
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
    ow = {
        title: "Select",
        stories: [
            {
                id: "select",
                name: "Select",
                component: function (e) {
                    let { selectionMode: l, withLeadingAndTrailing: t, withGroups: a, withLongLabels: i, ...r } = e,
                        [s, d] = o.useState(void 0),
                        [u, c] = o.useState([]),
                        p = oV(t, r.asyncOptions, a, i);
                    return "single" === l
                        ? (0, n.jsx)(a4.l, { ...r, selectionMode: l, options: p, onSelectionChange: d, value: s })
                        : (0, n.jsx)(a4.l, { ...r, selectionMode: l, options: p, onSelectionChange: c, value: u });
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
                    let { selectionMode: l, withLeadingAndTrailing: t, asyncOptions: a, withGroups: i, ...r } = e,
                        [s, d] = o.useState(void 0),
                        [u, c] = o.useState([]),
                        p = oV(t, a, i);
                    return "single" === l
                        ? (0, n.jsx)(nU.Z, { ...r, selectionMode: l, onSelectionChange: d, value: s, options: p })
                        : (0, n.jsx)(nU.Z, { ...r, selectionMode: l, onSelectionChange: c, value: u, options: p });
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
                            label: t,
                            hideLabel: a,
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
                        { required: h, disabled: f } = m,
                        x = oV(c, m.asyncOptions, p),
                        [y, g] = o.useState(null);
                    return (0, n.jsxs)(oy.iS, {
                        selectionMode: l,
                        onSelectionChange: g,
                        options: x,
                        value: y,
                        ...m,
                        children: [
                            (0, n.jsx)(oy.a3, {
                                label: t,
                                hideLabel: a,
                                placeholder: b,
                                required: h,
                                disabled: f,
                                description: i,
                                helperText: r,
                                errorMessage: s,
                                successMessage: d,
                                wrapTags: u,
                            }),
                            (0, n.jsx)(oy.X2, {}),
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
                            required: t,
                            shouldFocusWrap: a,
                            withLeadingAndTrailing: i,
                            withGroups: r,
                        } = e,
                        [s, d] = o.useState(null),
                        { flatOptions: u, groups: c } = o.useMemo(() => (0, ox.yG)(oj), []);
                    return (0, n.jsx)(of.q, {
                        selectionMode: l,
                        required: t,
                        shouldFocusWrap: a,
                        items: r ? u : i ? oC : ov,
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
function oS(e) {
    return {
        ...e,
        label: `${e.label} \u{2014} a very long option label for testing marquee scrolling speed and overflow in the Select playground`,
    };
}
function oV(e, l, t, a) {
    let n = o.useRef(null);
    return o.useMemo(() => {
        let o = a
                ? t
                    ? oj.map((e) => ({ ...e, options: e.options.map(oS) }))
                    : (e ? oC : ov).map(oS)
                : t
                  ? oj
                  : e
                    ? oC
                    : ov,
            i = `${t ?? !1}-${e ?? !1}-${a ?? !1}`;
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
    }, [e, l, t, a]);
}
var ok = t(893007);
let oE = [0.5, 0.75, 1, 1.25, 1.5, 2],
    oM = {
        title: "Slider",
        stories: [
            {
                id: "slider",
                name: "Slider",
                component: function (e) {
                    let { label: l, description: t, disabled: a, step: i, hideTooltip: r } = e,
                        [s, u] = o.useState(50),
                        [p, b] = o.useState(50);
                    return (0, n.jsxs)(c.B, {
                        gap: 8,
                        children: [
                            (0, n.jsx)(ok.A, {
                                label: l,
                                description: t,
                                disabled: a,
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
                    let { label: l, disabled: t, snapToMarks: a } = e,
                        [i, r] = o.useState(1);
                    return (0, n.jsx)(ok.A, {
                        label: l,
                        disabled: t,
                        marks: oE,
                        snapToMarks: a,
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
    oI = {
        title: "Switch",
        stories: [
            {
                id: "switch",
                name: "Switch",
                component: function (e) {
                    let { disabled: l, hasIcon: t, label: a, description: i, required: r, errorMessage: s } = e,
                        [d, u] = o.useState(!1);
                    return (0, n.jsx)(lm.d, {
                        label: a,
                        description: i,
                        required: r,
                        errorMessage: s,
                        hasIcon: t,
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
var oR = t(11779),
    oD = t(431527);
let oA = [
        { id: "strength", label: "Strength", icon: oR.TextWarningIcon },
        { id: "dexterity", label: "Dexterity" },
        { id: "wisdom", label: "Wisdom" },
        { id: "charisma", label: "Charisma" },
    ],
    oT = [
        { id: "safety", label: "Safety Center", href: "https://discord.com/safety" },
        { id: "support", label: "Support", href: "https://support.discord.com" },
    ],
    oB = {
        title: "TagGroup",
        stories: [
            {
                name: "TagGroup",
                id: "tag-group",
                component: function (e) {
                    let { disabled: l, removeable: t, layout: a, size: i } = e,
                        r = (0, O.bG)([F.default], () => F.default.getCurrentUser()),
                        s = o.useMemo(
                            () => [
                                { id: "strength", label: "Strength", icon: oR.TextWarningIcon },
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
                        h = (0, n.jsx)(oD.C, {
                            label: "Character attributes",
                            disabled: l,
                            layout: a,
                            size: i,
                            items: d,
                            onRemove: t ? b : void 0,
                        }),
                        f = t && (0, n.jsx)(p.$, { disabled: d.length === s.length, text: "Reset", onClick: m });
                    return "inline" === a
                        ? (0, n.jsxs)(c.B, {
                              gap: 24,
                              children: [(0, n.jsx)("div", { style: { display: "flex", gap: 4 }, children: h }), f],
                          })
                        : (0, n.jsxs)(c.B, { gap: 24, children: [h, f] });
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
                    return (0, n.jsx)(oD.C, { mode: "link", label: "Discord resources", disabled: l, items: oT });
                },
                controls: { disabled: { label: "Disabled", type: "boolean", defaultValue: !1 } },
            },
            {
                name: "TagGroup filter tags",
                id: "tag-group-filter",
                component: function (e) {
                    let { disabled: l, disallowEmptySelection: t, selectionMode: a, size: i } = e,
                        [r, s] = o.useState(() => new Set(["strength"])),
                        d = o.useMemo(() => new Set(["charisma"]), []),
                        u = o.useCallback((e) => {
                            "all" !== e && s(new Set(e));
                        }, []);
                    return (0, n.jsx)(c.B, {
                        gap: 24,
                        children: (0, n.jsx)(oD.C, {
                            variant: "filter",
                            label: "Character attributes",
                            disabled: l,
                            items: oA,
                            selectionMode: a,
                            selectedKeys: r,
                            onSelectionChange: u,
                            disabledKeys: d,
                            disallowEmptySelection: t,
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
var oN = t(95362),
    oP = t(206471),
    oL = t(404544);
let oO = {
    name: "Text",
    id: "text",
    component: d.E,
    controls: {
        variant: {
            label: "Variant",
            type: "select",
            defaultValue: "body-sm/normal",
            options: Object.values(oP.O).map((e) => ({ label: e, value: e })),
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
var oF = t(994484),
    oz = t(260509),
    o$ = t(711014),
    o_ = t(690521);
let oG = ["Wumpus", "Discord Staff", "Design Systems Team"],
    oW = { label: "Text", type: "text", defaultValue: "This is a toast message" };
var oq = t(992241),
    oH = t(381275);
let oU = Object.assign(
    function (e) {
        let { children: l, "aria-label": t, "aria-labelledby": a } = e;
        return (0, n.jsx)(oq.M, {
            "data-mana-component": "toolbar",
            "aria-label": t,
            "aria-labelledby": a,
            className: oH.KE,
            children: l,
        });
    },
    {
        Group: function (e) {
            let { children: l, "aria-label": t, "aria-labelledby": a } = e;
            return (0, n.jsx)("div", {
                role: "group",
                "data-mana-component": "toolbar-group",
                "aria-label": t,
                "aria-labelledby": a,
                className: oH.Os,
                children: l,
            });
        },
        Separator: function () {
            return (0, n.jsx)("div", {
                role: "separator",
                "aria-orientation": "vertical",
                "data-mana-component": "toolbar-separator",
                className: oH.me,
            });
        },
    },
);
var oK = t(683063),
    oX = t(557464);
let oZ = {
    title: "Tooltip",
    stories: [
        {
            name: "Tooltip",
            id: "tooltip",
            docs: "https://design.discord.tools/components/web/tooltip",
            component: function (e) {
                let {
                        text: l,
                        position: t,
                        align: a,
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
                return (0, n.jsx)(l6.m, {
                    text: l,
                    position: t,
                    align: a,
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
                        body: t,
                        showAsset: a,
                        assetSize: i,
                        padding: r,
                        position: s,
                        align: d,
                        caretAlign: u,
                        customOffset: c,
                        delay: b,
                        spacing: m,
                        forceOpen: h,
                        ...f
                    } = e,
                    x = o.useMemo(() => {
                        if ("center" !== u && null != u)
                            return "custom" === u ? { align: u, customOffset: c } : { align: u };
                    }, [u, c]),
                    y = o.useMemo(() => (a ? { type: "image", src: oX.A, aspectRatio: "1/1" } : void 0), [a]);
                return (0, n.jsx)(oK.u, {
                    title: l,
                    body: t,
                    position: s,
                    align: d,
                    padding: r,
                    delay: b,
                    spacing: m,
                    caretConfig: x,
                    asset: y,
                    assetSize: i,
                    forceOpen: h,
                    ...f,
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
var oY = t(508382),
    oQ = t(393743);
let oJ = {
    title: "FloatingLayer",
    stories: [
        {
            name: "FloatingLayer",
            id: "popover-layer",
            component: function (e) {
                let {
                        placement: l,
                        spacing: t,
                        autoFlip: a,
                        autoShift: i,
                        strategy: r,
                        portal: s,
                        blockPointerEvents: u,
                    } = e,
                    [c, b] = o.useState(!1);
                return (0, n.jsx)(oY.Ow, {
                    open: c,
                    onOpenChange: b,
                    placement: l,
                    spacing: t,
                    autoFlip: a,
                    autoShift: i,
                    strategy: r,
                    portal: s,
                    blockPointerEvents: u,
                    renderLayer: () =>
                        (0, n.jsx)("div", {
                            className: oQ.q,
                            children: (0, n.jsx)(d.E, { variant: "body-sm/medium", children: "FloatingLayer Content" }),
                        }),
                    children: (e) => {
                        let { ref: l, props: t } = e;
                        return (0, n.jsx)(p.$, {
                            variant: "primary",
                            text: "Target Element",
                            onClick: () => b(!c),
                            ...t,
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
var o0 = t(534798),
    o1 = t(717421),
    o2 = t(721613);
(t(393431), t(532706), t(42231), t(232424), t(949626), t(767709), t(65162));
let o4 = 0.001475,
    o3 = 1 + 1e-9;
!1;
function o5(e, l) {
    if (!Number.isFinite(l) || l <= 0)
        throw Error(`Spring ${e} must be a finite positive number; received ${String(l)}`);
}
function o6(e, l) {
    if (!Number.isFinite(l)) throw Error(`Spring ${e} must be finite; received ${String(l)}`);
}
function o8(e) {
    let l,
        t,
        a,
        n,
        o,
        { mass: i, stiffness: r, damping: s, initialVelocity: d = 0 } = e;
    (o5("mass", i), o5("stiffness", r), o5("damping", s), o6("initialVelocity", d));
    let u = r / i,
        c = s / (2 * i);
    (o5("derived angular frequency", u), o5("derived decay", c));
    let p = u - c ** 2;
    if ((o6("derived damping discriminant", p), p > 0)) {
        let e = Math.sqrt(p);
        ((a = c),
            (n = 1 / e),
            (l = (l) => Math.exp(-c * l) * Math.cos(e * l)),
            (t = (l) => {
                var t;
                return Math.exp(-c * l) * l * (0 == (t = e * l) ? 1 : Math.sin(t) / t);
            }),
            (o = (l, t) => Math.hypot(l, t / e)));
    } else {
        let e = Math.sqrt(-p);
        ((a = u / (c + e)),
            (n = e > 0 ? 1 / (2 * e) : 1 / 0),
            (l = (l) => (Math.exp(-a * l) * (1 + Math.exp(-2 * e * l))) / 2),
            (t = (l) => {
                var t;
                return Math.exp(-a * l) * l * (0 == (t = 2 * e * l) ? 1 : -Math.expm1(-t) / t);
            }),
            (o = () => 1 / 0));
    }
    function b(e, l) {
        let t = Math.abs(e),
            i = Math.abs(l),
            r = o(e, l),
            s = (e) => Math.exp(-a * e) * (t + i * Math.min(e, n)),
            d = Number.isFinite(r) ? (e) => Math.min(s(e), Math.exp(-a * e) * r) : s,
            u = 0 === i ? 0 : Math.max(0, 1 / a - t / i),
            c = Math.min(s(Math.min(u, n, 10)), r);
        return (o6("derived bound maximum", c), { evaluate: d, peakTime: u, maximum: c });
    }
    o5("derived slow decay rate", a);
    let m = c - d,
        h = u - c * d,
        f = u - 2 * c * d,
        x = -(c * u - 2 * c ** 2 * d + u * d),
        y = b(1, m),
        g = b(d, h),
        v = b(f, x);
    return (
        o6("derived acceleration bound", v.maximum),
        {
            position: (e) => 1 - (l(e) + m * t(e)),
            velocity: (e) => d * l(e) + h * t(e),
            acceleration: (e) => f * l(e) + x * t(e),
            positionErrorBound: y,
            velocityBound: g,
            boundPeakTime: Math.max(y.peakTime, g.peakTime),
            maxAbsoluteAcceleration: v.maximum,
        }
    );
}
function o9(e) {
    let l = o8(e),
        t = (function (e) {
            let l = (l) => 5e-4 >= e.positionErrorBound.evaluate(l) && 0.01 >= e.velocityBound.evaluate(l);
            if (!l(10)) throw Error("Spring does not settle within the 10000ms duration cap");
            let t = Math.min(e.boundPeakTime, 10),
                a = 10;
            for (let e = 0; e < 64; e += 1) {
                let e = (t + a) / 2;
                l(e) ? (a = e) : (t = e);
            }
            return Math.min(1e4, Math.max(1, Math.ceil(1e3 * a)));
        })(l),
        a = t / 1e3,
        {
            sampleCount: n,
            positionDecimals: o,
            sampleResidual: i,
        } = (function (e, l) {
            for (let t = 3; t <= 6; t += 1) {
                let a = 10 ** t,
                    n = (l * (e / a) ** 2) / 8;
                if (n <= 2e-5) return { sampleCount: a, positionDecimals: t - 2, sampleResidual: n };
            }
            throw Error(
                "Spring curvature needs a finer grid than 10^6 samples to stay within the 0.00002 sampling residual budget",
            );
        })(a, l.maxAbsoluteAcceleration),
        r = (function (e, l, t) {
            let a = new Float64Array(l + 1);
            for (let n = 0; n <= l; n += 1) {
                let o = (n / l) * t,
                    i = e.position(o);
                if (!Number.isFinite(i)) throw Error(`Spring position is not finite at ${o}s; received ${String(i)}`);
                let r = Math.abs(i - 1),
                    s = e.positionErrorBound.evaluate(o) * o3 + Number.EPSILON;
                if (r > s) throw Error(`Spring displacement ${r} at ${o}s exceeds its analytic bound ${s}`);
                let d = Math.abs(e.acceleration(o)),
                    u = e.maxAbsoluteAcceleration * o3 + Number.EPSILON;
                if (d > u) throw Error(`Spring acceleration ${d} at ${o}s exceeds its analytic bound ${u}`);
                a[n] = i;
            }
            if (0 !== a[0]) throw Error(`Spring must start at exactly 0; received ${String(a[0])}`);
            let n = Math.abs(a[l] - 1);
            if (n > 5e-4) throw Error(`Spring ends ${n} away from 1, over the 0.0005 endpoint snapping budget`);
            return a;
        })(l, n, a),
        s = (function (e, l) {
            let t = (function (e, l) {
                    let t = e.length - 1,
                        a = new Uint8Array(e.length);
                    ((a[0] = 1), (a[t] = 1));
                    for (let n = 1; n < t; n += 1) {
                        let t = e[n - 1],
                            o = e[n],
                            i = e[n + 1],
                            r = o > t && o >= i,
                            s = o < t && o <= i;
                        (r || s) && Math.abs(o - 1) > l && (a[n] = 1);
                    }
                    return a;
                })(e, l),
                a = [];
            for (let e = 0; e < t.length; e += 1) 1 === t[e] && a.push(e);
            for (let n = 0; n + 1 < a.length; n += 1)
                !(function (e, l, t, a, n) {
                    let o = [[t, a]];
                    for (; o.length > 0;) {
                        let t = o.pop();
                        if (null == t) break;
                        let [a, i] = t;
                        if (i - a < 2) continue;
                        let r = e[a],
                            s = (e[i] - r) / (i - a),
                            d = -1,
                            u = n;
                        for (let l = a + 1; l < i; l += 1) {
                            let t = Math.abs(e[l] - (r + s * (l - a)));
                            t > u && ((u = t), (d = l));
                        }
                        -1 !== d && ((l[d] = 1), o.push([a, d], [d, i]));
                    }
                })(e, t, a[n], a[n + 1], l);
            let n = [];
            for (let e = 0; e < t.length; e += 1) 1 === t[e] && n.push(e);
            return n;
        })(r, o4),
        d = o4 + i + Math.abs(r[n] - 1) + 5e-6;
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
        durationMilliseconds: t,
        stops: s.map((e, l) => ({ value: u[l], position: e / n })),
        stopCount: s.length,
        maxError: (function (e, l, t) {
            let a = 0;
            for (let n = 0; n + 1 < l.length; n += 1) {
                let o = l[n],
                    i = l[n + 1],
                    r = (t[n + 1] - t[n]) / (i - o);
                for (let l = o; l <= i; l += 1) {
                    let i = t[n] + r * (l - o);
                    a = Math.max(a, Math.abs(e[l] - i));
                }
            }
            return a;
        })(r, s, u),
    };
}
var o7 = t(995669);
let ie = "_SPRING",
    il = ["smooth", "soft", "snappy", "springy"],
    it = ["faster", "fast", "moderate", "slow", "slower"],
    ia = Object.entries(o2)
        .filter((e) => {
            let [l] = e;
            return l.endsWith(ie);
        })
        .map((e) => {
            let [l, t] = e;
            return { name: l.slice(0, -ie.length).toLowerCase().replace(/_/g, "-"), constantName: l, config: t };
        })
        .sort((e, l) => {
            let [t, a] = io(e.name),
                [n, o] = io(l.name);
            return t === n ? a - o : t - n;
        });
function io(e) {
    let [l, t] = e.split("-"),
        a = il.indexOf(l),
        n = it.indexOf(t);
    return -1 === a || -1 === n ? [-1, 0] : [a, n];
}
let ii = [{ transform: "translateX(0%)" }, { transform: "translateX(100%)" }];
function ir(e) {
    return {
        mass: e.mass,
        stiffness: e.stiffness,
        damping: e.damping,
        ...(null == e.velocity ? {} : { initialVelocity: e.velocity }),
    };
}
function is(e, l) {
    null != e && (e.style.transform = `translateX(${100 * l}%)`);
}
function id(e) {
    return `${Number((100 * e).toFixed(3))}%`;
}
function iu(e, l, t) {
    return e
        .map((e, a) => {
            let { timeMilliseconds: n, value: o } = e;
            return `${0 === a ? "M" : "L"}${l(n)},${t(o)}`;
        })
        .join(" ");
}
function ic(e) {
    let { name: l, exact: t, linear: a, trace: o, durationMilliseconds: i, endMilliseconds: s } = e,
        d = [...t, ...(a ?? []), ...(o ?? [])].map((e) => {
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
        className: o7.QI,
        viewBox: "0 0 320 160",
        role: "img",
        "aria-label": `Progress over time for the ${l} spring, from 0 to ${s} milliseconds`,
        children: [
            (0, n.jsx)("path", { className: o7.RH, d: `M${p(0)},${b(0)} H${p(s)}` }),
            (0, n.jsx)("path", { className: o7.RH, d: `M${p(0)},${b(1)} H${p(s)}` }),
            (0, n.jsx)("path", { className: o7.RH, d: `M${p(i)},${b(u)} V${b(c)}` }),
            (0, n.jsx)("path", { className: r()(o7.e8, o7.e0), d: iu(t, p, b) }),
            null != a && (0, n.jsx)("path", { className: r()(o7.e8, o7.sn), d: iu(a, p, b) }),
            null != o && o.length > 1 && (0, n.jsx)("path", { className: r()(o7.e8, o7.JS), d: iu(o, p, b) }),
        ],
    });
}
function ip(e) {
    let { swatchClassName: l, label: t } = e;
    return (0, n.jsx)("li", {
        children: (0, n.jsxs)(c.B, {
            direction: "horizontal",
            gap: 8,
            align: "center",
            children: [
                (0, n.jsx)("span", { className: r()(o7.nf, l), "aria-hidden": !0 }),
                (0, n.jsx)(d.E, { variant: "body-xs/normal", children: t }),
            ],
        }),
    });
}
function ib(e) {
    let { label: l, value: t } = e;
    return (0, n.jsxs)(c.B, {
        gap: 4,
        fullWidth: !1,
        children: [
            (0, n.jsx)(d.E, { variant: "body-xs/normal", color: "text-subtle", children: l }),
            (0, n.jsx)(d.E, { variant: "body-sm/semibold", children: t }),
        ],
    });
}
function im(e) {
    let { labelId: l, label: t, children: a } = e;
    return (0, n.jsxs)(c.B, {
        gap: 4,
        children: [
            (0, n.jsx)(d.E, { id: l, variant: "body-xs/normal", color: "text-subtle", children: t }),
            (0, n.jsxs)("div", {
                className: o7.hz,
                children: [(0, n.jsx)("div", { className: o7.u4 }), (0, n.jsx)("div", { className: o7.aC }), a],
            }),
        ],
    });
}
function ih(e) {
    let { token: l, runId: t, range: a } = e,
        { name: i, constantName: r, config: s } = l,
        p = o.useContext(u.C).reducedMotion.enabled,
        b = o.useMemo(() => ir(s), [s]),
        m = o.useMemo(() => o9(b), [b]),
        h = o.useMemo(() => o8(b).position, [b]),
        f = o.useMemo(() => {
            let e, l, t, a;
            return (
                (l = (e = getComputedStyle(document.documentElement)).getPropertyValue(`--motion-spring-${i}`).trim()),
                (a = Number.parseFloat((t = e.getPropertyValue(`--motion-spring-${i}-duration`).trim()))),
                "" !== l && t.endsWith("ms") && Number.isFinite(a) ? { easing: l, durationMilliseconds: a } : null
            );
        }, [i]),
        x = f?.durationMilliseconds ?? m.durationMilliseconds,
        y = o.useId(),
        g = o.useId(),
        v = o.useId(),
        C = o.useRef(null),
        j = o.useRef(null),
        w = o.useRef(null),
        S = o.useRef(null),
        V = o.useRef([]),
        [k, E] = o.useState(null),
        [M, I] = o.useState(p);
    M !== p && (I(p), E(null));
    let R = o.useRef(p),
        D = o.useRef(null),
        A = o.useCallback(() => {
            (S.current?.cancel(),
                (S.current = null),
                null != j.current && cancelAnimationFrame(j.current),
                (j.current = null));
        }, []),
        T = o.useCallback(() => {
            (A(),
                null != w.current &&
                    null != f &&
                    (S.current = w.current.animate(ii, { duration: 0, fill: "forwards" })),
                is(C.current, 1));
        }, [A, f]),
        B = o.useCallback(
            (e) => {
                let l;
                if ((A(), null != w.current && null != f)) {
                    let l = w.current.animate(ii, {
                        duration: f.durationMilliseconds,
                        easing: f.easing,
                        fill: "forwards",
                    });
                    ((l.startTime = e), (S.current = l));
                }
                !(function l(t) {
                    let a = t - e;
                    if (a >= x) {
                        (is(C.current, 1), (j.current = null));
                        return;
                    }
                    (is(C.current, h(Math.max(0, a) / 1e3)), (j.current = requestAnimationFrame(l)));
                })(
                    "number" == typeof (l = void 0 === document.timeline ? null : document.timeline.currentTime)
                        ? l
                        : o0.Globals.now(),
                );
            },
            [A, f, x, h],
        );
    (o.useLayoutEffect(() => {
        D.current?.stop();
    }, [t]),
        o.useLayoutEffect(() => (R.current ? T() : is(C.current, 0), A), [t, T, A]));
    let [{ progress: N }] = (0, o1.z)(
        {
            from: { progress: 0 },
            to: { progress: 1 },
            reset: !0,
            config: s,
            onStart: {
                progress: (e) => {
                    if (R.current) return;
                    let [l] = e.animation.values;
                    (B(o0.Globals.now() - (l?.elapsedTime ?? 0)),
                        (V.current = [{ timeMilliseconds: 0, value: 0 }]),
                        E(V.current));
                },
            },
            onChange: {
                progress: (e, l) => {
                    if (R.current) return;
                    let [t] = l.animation.values;
                    ((V.current = [...V.current, { timeMilliseconds: t?.elapsedTime ?? 0, value: e }]), E(V.current));
                },
            },
        },
        "respect-motion-settings",
        [t],
    );
    (o.useEffect(() => {
        R.current !== p && ((R.current = p), p && (T(), N.finish()), (V.current = []));
    }, [p, N, T]),
        o.useLayoutEffect(() => {
            D.current = N;
        }, [N]));
    let P = p ? null : k,
        L = Math.max(x, P?.[P.length - 1]?.timeMilliseconds ?? 0),
        O = o.useMemo(() => Array.from({ length: 241 }, (e, l) => (l / 240) * L), [L]),
        F = o.useMemo(() => O.map((e) => ({ timeMilliseconds: e, value: h(e / 1e3) })), [O, h]),
        z = o.useMemo(
            () =>
                null == f
                    ? null
                    : (function (e, l) {
                          let { easing: t, durationMilliseconds: a } = e,
                              n = new KeyframeEffect(null, null, { duration: a, easing: t, fill: "both" }),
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
                      })(f, O),
            [f, O],
        ),
        $ =
            null == P
                ? null
                : Math.max(
                      ...P.map((e) => {
                          let { timeMilliseconds: l, value: t } = e;
                          return Math.abs(t - h(l / 1e3));
                      }),
                  );
    return (0, n.jsxs)(c.B, {
        className: o7.Sh,
        gap: 12,
        children: [
            (0, n.jsxs)(c.B, {
                gap: 4,
                children: [
                    (0, n.jsx)(Z.D, { variant: "heading-md/semibold", children: i }),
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
                    (0, n.jsx)(ib, { label: "Stops", value: String(m.stopCount) }),
                    (0, n.jsx)(ib, { label: "Duration", value: `${x}ms` }),
                    (0, n.jsx)(ib, { label: "linear() max error", value: id(m.maxError) }),
                    (0, n.jsx)(ib, { label: "react-spring max gap", value: null == $ ? "Not recorded" : id($) }),
                ],
            }),
            null == f &&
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
                        className: o7.g$,
                        gap: 8,
                        children: [
                            (0, n.jsx)(ic, {
                                name: i,
                                exact: F,
                                linear: z,
                                trace: P,
                                durationMilliseconds: x,
                                endMilliseconds: L,
                            }),
                            (0, n.jsxs)(c.B, {
                                as: "ul",
                                className: o7.o1,
                                gap: 4,
                                children: [
                                    (0, n.jsx)(ip, { swatchClassName: o7._M, label: "Exact spring" }),
                                    (0, n.jsx)(ip, {
                                        swatchClassName: o7.YF,
                                        label: "CSS linear(), as the browser evaluates it",
                                    }),
                                    (0, n.jsx)(ip, {
                                        swatchClassName: o7.f7,
                                        label: "react-spring trace, drawn as it runs",
                                    }),
                                ],
                            }),
                        ],
                    }),
                    (0, n.jsxs)(c.B, {
                        className: o7.qY,
                        gap: 12,
                        style: {
                            "--custom-spring-motion-overshoot": String(a.overshoot),
                            "--custom-spring-motion-undershoot": String(a.undershoot),
                        },
                        children: [
                            (0, n.jsx)(im, {
                                labelId: y,
                                label: "Exact spring",
                                children: (0, n.jsx)("div", {
                                    ref: C,
                                    className: o7.aw,
                                    role: "img",
                                    "aria-labelledby": y,
                                    children: (0, n.jsx)("div", { className: o7.aP }),
                                }),
                            }),
                            (0, n.jsx)(im, {
                                labelId: g,
                                label: "CSS linear()",
                                children: (0, n.jsx)("div", {
                                    ref: w,
                                    className: o7.aw,
                                    role: "img",
                                    "aria-labelledby": g,
                                    children: (0, n.jsx)("div", { className: o7.aP }),
                                }),
                            }),
                            (0, n.jsx)(im, {
                                labelId: v,
                                label: "react-spring (approximate)",
                                children: (0, n.jsx)(o0.animated.div, {
                                    className: o7.aw,
                                    role: "img",
                                    "aria-labelledby": v,
                                    style: { transform: N.to((e) => `translateX(${100 * e}%)`) },
                                    children: (0, n.jsx)("div", { className: o7.aP }),
                                }),
                            }),
                            (0, n.jsx)(d.E, {
                                variant: "body-xs/normal",
                                color: "text-subtle",
                                children: `The line marks the target. Each lane leaves room for the largest overshoot of any spring, ${id(a.overshoot)}.`,
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
let ix = {
    collections: [
        {
            id: "mana",
            name: "Mana",
            groups: [
                {
                    title: "Text",
                    stories: [
                        oO,
                        {
                            name: "Typography Scales",
                            id: "text-scales",
                            component: function (e) {
                                return (0, n.jsx)(oN.Ar, {
                                    className: oL.H,
                                    children: Object.values(oP.O).map((l) =>
                                        (0, n.jsxs)(
                                            ed.Z,
                                            {
                                                className: oL.N,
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
                nI,
                lc,
                {
                    title: "Toolbar",
                    stories: [
                        {
                            name: "Toolbar",
                            id: "toolbar",
                            component: function () {
                                let [e, l] = o.useState(!1),
                                    [t, a] = o.useState(!1),
                                    i = e ? "Unmute microphone" : "Mute microphone";
                                return (0, n.jsxs)(oU, {
                                    "aria-label": "Message actions",
                                    children: [
                                        (0, n.jsxs)(oU.Group, {
                                            "aria-label": "Response actions",
                                            children: [
                                                (0, n.jsx)(p.$, { variant: "secondary", text: "Reply" }),
                                                (0, n.jsx)(l6.m, {
                                                    text: "More options",
                                                    children: (0, n.jsx)(ll.K, {
                                                        variant: "secondary",
                                                        icon: lt.ClydeIcon,
                                                        "aria-label": "More options",
                                                    }),
                                                }),
                                            ],
                                        }),
                                        (0, n.jsx)(oU.Separator, {}),
                                        (0, n.jsxs)(oU.Group, {
                                            "aria-label": "Message options",
                                            children: [
                                                (0, n.jsx)(l6.m, {
                                                    text: i,
                                                    children: (0, n.jsx)(la.k, {
                                                        icon: ln.MicrophoneIcon,
                                                        selectedIcon: lo.MicrophoneSlashIcon,
                                                        pressed: e,
                                                        "aria-label": i,
                                                        onClick: () => l((e) => !e),
                                                    }),
                                                }),
                                                (0, n.jsx)(lI.S, {
                                                    label: "Include attachments",
                                                    checked: t,
                                                    onChange: a,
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
                lE,
                lR,
                lA,
                aI,
                a_,
                a1,
                oc,
                op,
                oI,
                n5,
                {
                    title: "InlineNotice",
                    stories: [
                        {
                            name: "InlineNotice",
                            id: "inline-notice",
                            component: function (e) {
                                let {
                                        type: l,
                                        text: t,
                                        withLink: a,
                                        hidden: i,
                                        title: r,
                                        dismissable: s,
                                        ctaText: d,
                                        ctaLoading: u,
                                        role: b,
                                    } = e,
                                    [m, h] = o.useState(!1),
                                    f = a
                                        ? nR.intl.format(nR.t.MOIaNd, {
                                              keyboardNavArticle: "https://support.discord.com",
                                          })
                                        : t;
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
                                          message: f,
                                          title: "" === r ? void 0 : r,
                                          onDismiss: s ? () => h(!0) : void 0,
                                          action: "" === d ? void 0 : { text: d, onClick: () => {}, loading: u },
                                          role: b,
                                      });
                            },
                            controls: nD,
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
                                let { actionLoading: l, ...t } = e,
                                    [a, i] = o.useState(!1),
                                    [r, s] = o.useState(0),
                                    u = o.useRef(null),
                                    b = !a && (0, aD.S0)(t),
                                    m = (0, O.bG)([F.default], () => (0, no.iM)(F.default.getCurrentUser()));
                                return (0, n.jsxs)(c.B, {
                                    gap: 16,
                                    children: [
                                        (0, n.jsx)(d.E, {
                                            variant: "body-sm/semibold",
                                            color: "text-feedback-warning",
                                            children:
                                                "Work in progress: GlobalBanner isn't ready for product code yet.",
                                        }),
                                        m ? (0, n.jsx)(np, { config: t }) : null,
                                        (0, n.jsxs)(c.B, {
                                            direction: "horizontal",
                                            gap: 8,
                                            children: [
                                                (0, n.jsx)(p.$, {
                                                    text: a ? "Show banner" : "Replay enter",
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
                                        a
                                            ? null
                                            : (0, n.jsx)(
                                                  aD.CF,
                                                  { ref: u, config: t, actionLoading: l, onDismiss: () => i(!0) },
                                                  r,
                                              ),
                                    ],
                                });
                            },
                            controls: nj,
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
                                                (0, n.jsx)(nb, {
                                                    children:
                                                        "Every type with a title, as in the Figma R2 frames, and a link",
                                                }),
                                                (0, n.jsx)(nt.q, {
                                                    variant: "status",
                                                    type: "critical",
                                                    title: "Someone signed in to your account from a new device,",
                                                    message: "so change your password if it wasn\u2019t you.",
                                                    primaryAction: { text: "Change Password", onClick: () => {} },
                                                    secondaryAction: { text: "Review Devices", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(nt.q, {
                                                    variant: "status",
                                                    type: "warning",
                                                    title: "Discord will be down for maintenance tonight",
                                                    message: "from 10pm to 11pm.",
                                                    link: { text: "Discord Status", href: "https://discordstatus.com" },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(nt.q, {
                                                    variant: "status",
                                                    type: "info",
                                                    leadingAccessory: (0, n.jsx)(nn.BellSlashIcon, {
                                                        size: "refresh_sm",
                                                        color: "currentColor",
                                                    }),
                                                    title: "Desktop notifications are off,",
                                                    message:
                                                        "so turn them on to see new messages while Discord runs in the background.",
                                                    primaryAction: { text: "Turn On Notifications", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(nt.q, {
                                                    variant: "status",
                                                    type: "connected",
                                                    leadingAccessory: "voice",
                                                    title: "You\u2019re in a voice call on your phone,",
                                                    message: "so transfer it here to keep talking from your computer.",
                                                    primaryAction: { text: "Transfer Call", onClick: () => {} },
                                                    secondaryAction: { text: "Stay on Phone", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(nt.q, {
                                                    variant: "promotion",
                                                    type: "nitro",
                                                    leadingAccessory: (0, n.jsx)(X.NitroWheelIcon, {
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
                                                (0, n.jsx)(nt.q, {
                                                    variant: "promotion",
                                                    type: "expressive",
                                                    leadingAccessory: (0, n.jsx)(na.OrbsIcon, {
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
                                                (0, n.jsx)(nb, { children: "Status banners" }),
                                                (0, n.jsx)(nt.q, {
                                                    variant: "status",
                                                    type: "critical",
                                                    message:
                                                        "Your Nitro payment didn\u2019t go through, so update your payment method to keep your perks.",
                                                    primaryAction: { text: "Update Payment", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(nt.q, {
                                                    variant: "status",
                                                    type: "critical",
                                                    message:
                                                        "Verify your email address to keep sending messages and joining servers on Discord.",
                                                    primaryAction: { text: "Verify Email", onClick: () => {} },
                                                }),
                                                (0, n.jsx)(nt.q, {
                                                    variant: "status",
                                                    type: "warning",
                                                    title: "Your version of macOS is no longer supported,",
                                                    message: "so update it to keep getting Discord updates.",
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(nt.q, {
                                                    variant: "status",
                                                    type: "info",
                                                    title: "Streamer Mode is on,",
                                                    message:
                                                        "so your personal details and server invite links are hidden on stream.",
                                                    primaryAction: { text: "Turn Off", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(nt.q, {
                                                    variant: "status",
                                                    type: "connected",
                                                    leadingAccessory: "voice",
                                                    message:
                                                        "You\u2019re in a voice call in General with your mic muted, so unmute when you\u2019re ready to talk.",
                                                    primaryAction: { text: "Unmute Mic", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(nt.q, {
                                                    variant: "status",
                                                    type: "connected",
                                                    leadingAccessory: "video",
                                                    message:
                                                        "You\u2019re in a video call with Wumpus, and your camera is off until you turn it on.",
                                                    primaryAction: { text: "Turn On Camera", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(nt.q, {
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
                                                (0, n.jsx)(nb, { children: "Promotions" }),
                                                (0, n.jsx)(nt.q, {
                                                    variant: "promotion",
                                                    type: "expressive",
                                                    leadingAccessory: (0, n.jsx)(na.OrbsIcon, {
                                                        size: "sm",
                                                        color: "currentColor",
                                                    }),
                                                    title: "Earn 2x Orbs",
                                                    message:
                                                        "when you complete Quests this week, with no limit on how many you can finish.",
                                                    primaryAction: { text: "Find Quests", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(nt.q, {
                                                    variant: "promotion",
                                                    type: "nitro",
                                                    message:
                                                        "Send a friend Nitro this week, and we\u2019ll add an avatar decoration to their gift.",
                                                    primaryAction: { text: "Send Nitro", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(nt.q, {
                                                    variant: "promotion",
                                                    type: "expressive",
                                                    leadingAccessory: (0, n.jsx)(aD.vy, {}),
                                                    message:
                                                        "Get Discord on your phone and computer to keep up with your friends wherever you are.",
                                                    primaryAction: { text: "Get the App", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(nt.q, {
                                                    variant: "promotion",
                                                    type: "expressive",
                                                    leadingAccessory: (0, n.jsx)(aD.lv, {}),
                                                    message:
                                                        "New avatar decorations and profile effects just landed in the Shop, including a Wumpus set.",
                                                    primaryAction: { text: "Visit the Shop", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(nt.q, {
                                                    variant: "promotion",
                                                    type: "nitro",
                                                    leadingAccessory: (0, n.jsx)(X.NitroWheelIcon, {
                                                        size: "md",
                                                        color: "currentColor",
                                                    }),
                                                    message:
                                                        "Your Nitro trial ends in 3 days, but you can keep your perks for less with a yearly plan.",
                                                    primaryAction: { text: "Get Nitro", onClick: () => {} },
                                                    secondaryAction: { text: "Compare Plans", onClick: () => {} },
                                                    onDismiss: () => {},
                                                }),
                                                (0, n.jsx)(nt.q, {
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
                                        (0, n.jsx)(nx, {}),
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
                                        (0, n.jsx)(aO, { ...e }, e.endTime),
                                    ],
                                });
                            },
                            controls: az,
                        },
                        {
                            name: "Appearances, sizes, and colors",
                            id: "countdown-variants",
                            component: function () {
                                let e = (0, aD.A8)(2763e5);
                                return (0, n.jsxs)(c.B, {
                                    gap: 24,
                                    children: [
                                        (0, n.jsx)(d.E, {
                                            variant: "body-sm/semibold",
                                            color: "text-feedback-warning",
                                            children: "Work in progress: Countdown isn't ready for product code yet.",
                                        }),
                                        (0, n.jsx)("div", {
                                            className: aA.t,
                                            children: (0, n.jsx)(c.B, {
                                                gap: 16,
                                                children: aB.flatMap((l) =>
                                                    aN.map((t) =>
                                                        (0, n.jsxs)(
                                                            c.B,
                                                            {
                                                                gap: 8,
                                                                children: [
                                                                    (0, n.jsx)(aF, {
                                                                        onBackdrop: !0,
                                                                        children: `${l.label}, ${t.label}`,
                                                                    }),
                                                                    (0, n.jsxs)(c.B, {
                                                                        direction: "horizontal",
                                                                        gap: 12,
                                                                        align: "center",
                                                                        children: [
                                                                            aP.map((a) =>
                                                                                (0, n.jsx)(
                                                                                    aL,
                                                                                    {
                                                                                        endsAt: e,
                                                                                        appearance: l.value,
                                                                                        size: t.value,
                                                                                        variant: a.value,
                                                                                    },
                                                                                    a.value,
                                                                                ),
                                                                            ),
                                                                            "timer" === l.value
                                                                                ? aP.map((l) =>
                                                                                      (0, n.jsx)(
                                                                                          aL,
                                                                                          {
                                                                                              endsAt: e,
                                                                                              appearance: "timer",
                                                                                              size: t.value,
                                                                                              variant: l.value,
                                                                                              showDays: !0,
                                                                                              showSeconds: !0,
                                                                                          },
                                                                                          `${l.value}-full`,
                                                                                      ),
                                                                                  )
                                                                                : null,
                                                                            aP.map((a) =>
                                                                                (0, n.jsx)(
                                                                                    aL,
                                                                                    {
                                                                                        endsAt: e,
                                                                                        appearance: l.value,
                                                                                        size: t.value,
                                                                                        variant: a.value,
                                                                                        showIcon: !1,
                                                                                    },
                                                                                    `${a.value}-no-icon`,
                                                                                ),
                                                                            ),
                                                                        ],
                                                                    }),
                                                                ],
                                                            },
                                                            `${l.value}-${t.value}`,
                                                        ),
                                                    ),
                                                ),
                                            }),
                                        }),
                                        (0, n.jsxs)(c.B, {
                                            gap: 8,
                                            children: [
                                                (0, n.jsx)(aF, { children: "sm next to a Badge, in a Shop listing" }),
                                                aB.map((l) =>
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
                                                                (0, n.jsx)(e8.E, { type: "new", variant: "secondary" }),
                                                                (0, n.jsx)(aL, {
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
                n$,
                ow,
                oM,
                os,
                ou,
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
                                        (0, n.jsx)(oF.y, { text: l, variant: "default" }),
                                        (0, n.jsx)(oF.y, {
                                            text: l,
                                            variant: "default",
                                            icon: lM.CircleInformationIcon,
                                        }),
                                        (0, n.jsx)(oF.y, {
                                            text: l,
                                            variant: "default",
                                            icon: lM.CircleInformationIcon,
                                            iconColor: b.A.colors.ICON_BRAND,
                                            secondaryIconColor: b.A.colors.ICON_DEFAULT,
                                        }),
                                        (0, n.jsx)(oF.y, {
                                            text: l,
                                            variant: "default",
                                            icon: H.StarIcon,
                                            iconColor: b.A.colors.ICON_BRAND,
                                        }),
                                        (0, n.jsx)(oF.y, { text: l, variant: "success" }),
                                        (0, n.jsx)(oF.y, { text: l, variant: "critical" }),
                                    ],
                                });
                            },
                            controls: { text: oW },
                        },
                        {
                            name: "Toasts with entities",
                            id: "toast-entities",
                            component: function (e) {
                                let { text: l } = e,
                                    t = (0, O.bG)([o$.Ay, eP.A], () =>
                                        o$.Ay.getFlattenedGuildIds()
                                            .map((e) => eP.A.getGuild(e))
                                            .find((e) => e?.icon != null),
                                    ),
                                    a = o_.Ay.getURL("\uD83D\uDC4B"),
                                    o = o_.Ay.getURL("\uD83D\uDD25");
                                return (0, n.jsxs)(c.B, {
                                    gap: 12,
                                    children: [
                                        (0, n.jsx)(oF.y, {
                                            text: l,
                                            icon:
                                                "" !== a
                                                    ? { type: "emoji", src: a, alt: "\uD83D\uDC4B" }
                                                    : { type: "emoji", unicode: "\uD83D\uDC4B" },
                                        }),
                                        (0, n.jsx)(oF.y, {
                                            text: l,
                                            icon:
                                                "" !== o
                                                    ? { type: "emoji", src: o, alt: "\uD83D\uDD25" }
                                                    : { type: "emoji", unicode: "\uD83D\uDD25" },
                                        }),
                                        (0, n.jsx)(oF.y, {
                                            text: l,
                                            icon: {
                                                type: "avatar",
                                                src: "https://cdn.discordapp.com/embed/avatars/0.png",
                                                alt: "Nelly",
                                            },
                                        }),
                                        null != t &&
                                            (0, n.jsx)(oF.y, {
                                                text: t.name,
                                                icon: { type: "guild", src: (0, oz.Iv)(t, 48), name: t.name },
                                            }),
                                        oG.map((e) =>
                                            (0, n.jsx)(
                                                oF.y,
                                                { text: e, icon: { type: "guild", src: null, name: e } },
                                                e,
                                            ),
                                        ),
                                    ],
                                });
                            },
                            controls: { text: oW },
                        },
                    ],
                },
                oZ,
                lg,
                oB,
                nl,
                oJ,
                {
                    title: "Rive Animations",
                    stories: [
                        {
                            name: "All Animations",
                            id: "rive-all-animations",
                            component: function () {
                                let [e, l] = o.useState(!0),
                                    t = o.useContext(u.C),
                                    [a, i] = o.useState(0),
                                    r = o.useMemo(
                                        () => ({ ...t, reducedMotion: { ...t.reducedMotion, enabled: e } }),
                                        [t, e],
                                    );
                                return (0, n.jsxs)(u.C.Provider, {
                                    value: r,
                                    children: [
                                        (0, n.jsx)("div", {
                                            className: om.QT,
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
                                                className: om.Vg,
                                                children: oh.map((e) => {
                                                    let { name: l, Component: t } = e;
                                                    return (0, n.jsxs)(
                                                        "div",
                                                        {
                                                            className: om.Hn,
                                                            children: [
                                                                (0, n.jsx)("div", {
                                                                    className: om.k$,
                                                                    children: (0, n.jsx)(t, {
                                                                        style: { width: "100%", height: "100%" },
                                                                    }),
                                                                }),
                                                                (0, n.jsx)(d.E, {
                                                                    variant: "body-xs/normal",
                                                                    color: "text-subtle",
                                                                    className: om.Pf,
                                                                    children: l,
                                                                }),
                                                            ],
                                                        },
                                                        l,
                                                    );
                                                }),
                                            },
                                            a,
                                        ),
                                    ],
                                });
                            },
                        },
                    ],
                },
                { title: "Animated Asset", stories: [P] },
                {
                    title: "Motion",
                    stories: [
                        {
                            name: "Spring tokens",
                            id: "spring-motion-tokens",
                            component: function (e) {
                                let { springName: l, forceReducedMotion: t } = e,
                                    [a, i] = o.useState(0),
                                    r =
                                        ia.find((e) => {
                                            let { name: t } = e;
                                            return t === l;
                                        }) ?? ia[0],
                                    s = o.useMemo(() => {
                                        let e;
                                        return {
                                            overshoot:
                                                Math.max(
                                                    1,
                                                    ...(e = ia.flatMap((e) => {
                                                        let { config: l } = e;
                                                        return o9(ir(l)).stops.map((e) => {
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
                                                enabled: t || b.reducedMotion.enabled,
                                            },
                                        }),
                                        [b, t],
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
                                            (0, n.jsx)(ih, { token: r, runId: a, range: s }, r.constantName),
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
                                    options: ia.map((e) => {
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
