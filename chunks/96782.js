(n(938796), n(321073));
var l = n(477900),
    s = n(582128),
    i = n(503698),
    a = n.n(i),
    r = n(665260),
    o = n(866665),
    u = n(939249),
    d = n(22231),
    c = n(241326),
    m = n(789645),
    h = n(251843),
    x = n(765671),
    p = n(384015),
    C = n(390248),
    g = n(338717),
    f = n(33358),
    I = n(643612),
    j = n(207133),
    A = n(302031),
    _ = n(734057),
    E = n(129230),
    y = n(515718),
    N = n(448381),
    S = n(838541),
    v = n(652215),
    L = n(792996),
    P = n(645970),
    M = n(562146);
function T(e) {
    let {
            mimeType: t,
            downloadURL: n,
            onRemoveItem: i,
            onEditItem: r,
            showDownload: m,
            isVisualMediaType: h,
            type: C,
            isSingleMosaicItem: g,
        } = e,
        f = s.useRef(null),
        [I, j] = s.useState(0);
    (0, x.i4)(f, (e) => {
        let { width: t } = e;
        null != t && j(Math.floor((t - 8) / 32));
    });
    let A = "CLIP" === C && g,
        _ = [];
    (null == r ||
        A ||
        _.push(
            (0, l.jsx)(
                o.m,
                {
                    text: L.intl.string(L.t.Y8ujqr),
                    children: (0, l.jsx)(u.D, {
                        className: M.HF,
                        focusProps: { offset: 2 },
                        onClick: r,
                        "aria-label": L.intl.string(L.t.Y8ujqr),
                        children: (0, l.jsx)(d.PencilIcon, {
                            size: "custom",
                            color: "currentColor",
                            width: 20,
                            height: 20,
                        }),
                    }),
                },
                "edit",
            ),
        ),
        null != i &&
            _.push(
                (0, l.jsx)(
                    o.m,
                    {
                        text: L.intl.string(L.t["/XT3ij"]),
                        children: (0, l.jsx)(u.D, {
                            className: a()(M.HF, P.GC),
                            focusProps: { offset: 2 },
                            onClick: i,
                            "aria-label": L.intl.string(L.t["0+xZH0"]),
                            children: (0, l.jsx)(c.TrashIcon, {
                                size: "custom",
                                color: "currentColor",
                                width: 20,
                                height: 20,
                            }),
                        }),
                    },
                    "remove",
                ),
            ),
        m &&
            !A &&
            _.push(
                (0, l.jsx)(
                    o.m,
                    {
                        text: L.intl.string(L.t["1WjMbC"]),
                        children: (0, l.jsx)(p.A, {
                            target: "_blank",
                            rel: "noreferrer noopener",
                            className: M.HF,
                            iconClassName: P.qG,
                            focusProps: { offset: 2 },
                            href: n,
                            mimeType: t,
                        }),
                    },
                    "download",
                ),
            ));
    let E = Math.max(0, _.length - I);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            I > 0 && _.length > 0 && (0, l.jsx)("div", { className: a()(M.aq, { [M.XE]: !h }), children: _.slice(E) }),
            (0, l.jsx)("div", { ref: f, className: M.St }),
        ],
    });
}
function O(e) {
    let {
            message: t,
            item: n,
            autoPlayGif: i,
            canRemoveItem: a,
            onRemoveItem: r,
            canEditItem: o,
            onEditItem: d,
            onClick: c,
            onSeekRequest: x,
            onOpenInMediaViewer: p,
            handlePreloadImage: C,
            onContextMenu: g,
            onPlay: f,
            renderImageComponent: A,
            renderVideoComponent: N,
            renderAudioComponent: M,
            renderPlaintextFilePreview: O,
            renderGenericFileComponent: b,
            renderVisualPlaceholderComponent: U,
            className: w,
            imgContainerClassName: R,
            imgClassName: k,
            focusable: H,
            hiddenSpoilers: D,
            mediaLayoutType: W,
            maxWidth: G,
            maxHeight: F,
            useFullWidth: V,
            isVisualMediaType: q,
            onVideoControlsShow: z,
            onVideoControlsHide: X,
            forcePlaceholder: B,
            isSingleMosaicItem: Q,
            allowFullScreen: Y,
        } = e,
        { width: K, height: $, spoiler: Z, type: J, contentType: ee } = n,
        [et, en] = s.useState(!1),
        el = t.getChannelId(),
        es = _.A.getChannel(el),
        ei = (0, j.A)(el),
        ea = s.useMemo(() => (null != ee && -1 !== ee.indexOf("/") ? ee.split("/") : ["unknown", "unknown"]), [ee]),
        er = !1;
    if (q) {
        (null == K || null == $) && (er = !0);
        let e = (0, y.U8)({ width: K ?? 0, height: $ ?? 0, maxWidth: G ?? 550, maxHeight: F ?? 350 });
        !V && (e * (K ?? 0) < 40 || e * ($ ?? 0) < 40) && (er = !0);
    }
    let eo = s.useCallback(() => {
            r(n);
        }, [n, r]),
        eu = s.useCallback(() => {
            d(n);
        }, [n, d]),
        ed = s.useCallback(() => {
            E.default.track(v.HAw.IMAGE_HOVERED, {
                guild_id: es?.guild_id,
                channel_id: es?.id,
                image_recommendations_shown: !1,
            });
        }, [es]),
        ec = s.useCallback(() => {
            if (W === S.d.MOSAIC) {
                let e = (!ei && ["VIDEO", "CLIP", "AUDIO"].includes(J)) || "OTHER" === J;
                return er
                    ? null
                    : !et &&
                          (0, l.jsx)(T, {
                              mimeType: ea,
                              downloadURL: n.downloadUrl,
                              showDownload: e,
                              onRemoveItem: a ? eo : void 0,
                              onEditItem: o ? eu : void 0,
                              isVisualMediaType: q,
                              type: J,
                              isSingleMosaicItem: Q,
                          });
            }
            return (
                a &&
                (0, l.jsx)(u.D, {
                    className: Z ? P.yR : P.Yg,
                    focusProps: { offset: { bottom: 4 } },
                    onClick: () => r(n),
                    "aria-label": L.intl.string(L.t["0+xZH0"]),
                    children: (0, l.jsx)(m.XSmallIcon, { size: "xs", color: "currentColor" }),
                })
            );
        }, [W, a, Z, ei, J, er, et, ea, n, eo, eu, o, q, r, Q]);
    if (B)
        return (0, l.jsx)(h._, {
            className: w,
            readyState: v.Rv1.READY,
            src: "",
            width: K ?? 350,
            height: $ ?? 350,
            maxWidth: G,
            maxHeight: F,
            mediaLayoutType: W,
            useFullWidth: V,
            zoomable: !1,
        });
    switch (J) {
        case "IMAGE":
            return (0, l.jsx)(I.G.Consumer, {
                children: (e) =>
                    (0, l.jsx)(A, {
                        item: n,
                        message: t,
                        width: K,
                        height: $,
                        autoPlay: i && !D,
                        onClick: c,
                        onContextMenu: g,
                        shouldHideMediaOptions: ei,
                        renderAccessory: e,
                        renderAdjacentContent: ec,
                        containerClassName: w,
                        className: R,
                        imageClassName: k,
                        shouldLink: H,
                        hiddenSpoilers: D,
                        responsive: !0,
                        mediaLayoutType: W,
                        maxWidth: G,
                        maxHeight: F,
                        useFullWidth: V,
                        handlePreloadImage: C,
                        onMouseEnter: ed,
                    }),
            });
        case "VIDEO":
        case "CLIP":
            return (0, l.jsx)(N, {
                item: n,
                message: t,
                width: K,
                height: $,
                onClick: c,
                onSeekRequest: x,
                onOpenInMediaViewer: p,
                onContextMenu: g,
                renderAdjacentContent: ec,
                naturalWidth: K,
                naturalHeight: $,
                className: w,
                playable: H,
                responsive: !0,
                hiddenSpoilers: D,
                mediaLayoutType: W,
                maxWidth: G,
                maxHeight: F,
                useFullWidth: V,
                mimeType: ea,
                onControlsShow: z,
                onControlsHide: X,
                downloadable: !ei,
                isSingleMosaicItem: Q,
                allowFullScreen: Y,
                onPlay: f,
            });
        case "VISUAL_PLACEHOLDER":
            if (null == U) return null;
            return (0, l.jsx)(U, {
                item: n,
                message: t,
                className: R,
                imageClassName: k,
                maxWidth: G,
                maxHeight: F,
                mediaLayoutType: W,
                useFullWidth: V,
            });
        case "AUDIO":
            return (0, l.jsx)(M, {
                item: n,
                message: t,
                className: w,
                playable: H,
                mimeType: ea,
                renderAdjacentContent: ec,
                onVolumeShow: () => en(!0),
                onVolumeHide: () => en(!1),
                onPlay: f,
            });
        case "PLAINTEXT_PREVIEW":
            return (0, l.jsx)(O, {
                item: n,
                message: t,
                className: w,
                onClick: c,
                onContextMenu: g,
                renderAdjacentContent: ec,
            });
        case "OTHER":
            return (0, l.jsx)(b, {
                item: n,
                message: t,
                className: w,
                onClick: c,
                onContextMenu: g,
                renderAdjacentContent: ec,
            });
        case "INVALID":
            return null;
    }
}
n.d(
    t,
    {},
    {
        Ay: function (e) {
            let {
                    className: t,
                    item: n,
                    message: i,
                    getObscureReason: r,
                    useFullWidth: o,
                    mediaLayoutType: u,
                    isSingleMosaicItem: d,
                    displayGridItem: c,
                    ...m
                } = e,
                { width: h, height: x, type: p } = n,
                I = r(n, (0, f.P)(i)),
                [j, _] = s.useState(I),
                [E, v] = s.useState(null != I);
            I !== j && (_(I), v(null != I));
            let L = (0, C.qZ)(I),
                M = u === S.d.MOSAIC,
                T = !M && ((null != h && h < 200) || (null != x && x < 50)),
                b = "IMAGE" === p || "VIDEO" === p || "CLIP" === p,
                U = (0, N.Xg)(p),
                w = d && null != I && (0, C.j8)(h, x),
                [R, k] = s.useState(!1);
            function H() {
                k(!0);
            }
            function D() {
                k(!1);
            }
            function W() {
                let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                return (0, l.jsx)(O, {
                    ...m,
                    item: n,
                    message: i,
                    getObscureReason: r,
                    isSingleMosaicItem: d,
                    hiddenSpoilers: e,
                    className: a()(t, P.bq, {
                        [P.cd]: E && !T,
                        [P.rP]: E && I === g.Oc.SPOILER,
                        [P.xu]: E && null != I && g._K.has(I),
                        [P.sC]: E && e,
                        [P.mG]: E && T,
                    }),
                    focusable: !e,
                    mediaLayoutType: u,
                    useFullWidth: (!!w && !!e) || o,
                    isVisualMediaType: U,
                    onVideoControlsShow: H,
                    onVideoControlsHide: D,
                    forcePlaceholder: L && E,
                });
            }
            return (0, l.jsx)("div", {
                style: c ? { minWidth: 0, width: `${m.maxWidth}px` } : void 0,
                className: a()(P.wO, { [P.xV]: b, [P.D$]: o, [P.UI]: M, [P.JP]: M && U }),
                children:
                    null != I
                        ? (0, l.jsx)(A.Ay, {
                              type: A.Ay.Types.ATTACHMENT,
                              inline: T,
                              reason: I,
                              isSingleMosaicItem: d,
                              obscured: E,
                              containerStyles: (function (e, t, n) {
                                  if (!t) return;
                                  let l = e.width;
                                  if (void 0 !== e.width && void 0 !== e.height) {
                                      let { width: t } = (0, y.Uj)({
                                          width: e.width,
                                          height: e.height,
                                          maxWidth: 400,
                                          maxHeight: 300,
                                      });
                                      l = t;
                                  }
                                  return {
                                      ...(n !== S.d.MOSAIC && { maxWidth: l ?? "400px" }),
                                      width: "100%",
                                      height: "100%",
                                      justifySelf: "auto",
                                  };
                              })(n, b, u),
                              obscurityControlClassName: a()({ [P.yi]: "VIDEO" === p && d && !E && R }),
                              onToggleObscurity: () => v((e) => !e),
                              children: (e) => W(e),
                          })
                        : W(),
            });
        },
        rC: function (e, t) {
            return {
                uniqueId: e.id,
                originalItem: e,
                type: (0, N.NI)(e, t),
                downloadUrl: e.url,
                height: e.height,
                width: e.width,
                spoiler: (0, r.Lt)(e.flags ?? 0, v.sbO.IS_SPOILER),
                contentType: e.content_type,
                srcIsAnimated: (0, r.Lt)(e.flags ?? 0, v.sbO.IS_ANIMATED),
            };
        },
        zB: T,
    },
);
