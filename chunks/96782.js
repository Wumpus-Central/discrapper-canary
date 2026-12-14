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
    p = n(781345),
    C = n(384015),
    g = n(390248),
    f = n(338717),
    I = n(33358),
    j = n(643612),
    A = n(207133),
    _ = n(302031),
    E = n(734057),
    y = n(129230),
    N = n(515718),
    v = n(448381),
    S = n(838541),
    L = n(652215),
    P = n(146587),
    M = n(645970),
    T = n(562146);
function O(e) {
    let {
            mimeType: t,
            downloadURL: n,
            onRemoveItem: i,
            onEditItem: r,
            showDownload: m,
            isVisualMediaType: h,
            type: g,
            isSingleMosaicItem: f,
        } = e,
        I = s.useRef(null),
        [j, A] = s.useState(0);
    (0, x.i4)(I, (e) => {
        let { width: t } = e;
        null != t && A(Math.floor((t - 8) / 32));
    });
    let _ = "CLIP" === g && f,
        E = [];
    (null == r ||
        _ ||
        E.push(
            (0, l.jsx)(
                o.m,
                {
                    text: P.intl.string(P.t.Y8ujqr),
                    children: (0, l.jsx)(u.D, {
                        className: T.HF,
                        focusProps: { offset: 2 },
                        onClick: r,
                        "aria-label": P.intl.string(P.t.Y8ujqr),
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
            E.push(
                (0, l.jsx)(
                    o.m,
                    {
                        text: P.intl.string(P.t["/XT3ij"]),
                        children: (0, l.jsx)(u.D, {
                            className: a()(T.HF, M.GC),
                            focusProps: { offset: 2 },
                            onClick: i,
                            "aria-label": P.intl.string(P.t["0+xZH0"]),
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
            !_ &&
            E.push(
                (0, l.jsx)(
                    o.m,
                    {
                        text: P.intl.string(P.t["1WjMbC"]),
                        children: (0, l.jsx)(C.A, {
                            target: "_blank",
                            rel: "noreferrer noopener",
                            className: T.HF,
                            iconClassName: M.qG,
                            focusProps: { offset: 2 },
                            href: n,
                            mimeType: t,
                            onDownload: "CLIP" === g ? () => (0, p.b)(n) : void 0,
                        }),
                    },
                    "download",
                ),
            ));
    let y = Math.max(0, E.length - j);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            j > 0 && E.length > 0 && (0, l.jsx)("div", { className: a()(T.aq, { [T.XE]: !h }), children: E.slice(y) }),
            (0, l.jsx)("div", { ref: I, className: T.St }),
        ],
    });
}
function b(e) {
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
            renderImageComponent: I,
            renderVideoComponent: _,
            renderAudioComponent: v,
            renderPlaintextFilePreview: T,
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
        es = E.A.getChannel(el),
        ei = (0, A.A)(el),
        ea = s.useMemo(() => (null != ee && -1 !== ee.indexOf("/") ? ee.split("/") : ["unknown", "unknown"]), [ee]),
        er = !1;
    if (q) {
        (null == K || null == $) && (er = !0);
        let e = (0, N.U8)({ width: K ?? 0, height: $ ?? 0, maxWidth: G ?? 550, maxHeight: F ?? 350 });
        !V && (e * (K ?? 0) < 40 || e * ($ ?? 0) < 40) && (er = !0);
    }
    let eo = s.useCallback(() => {
            r(n);
        }, [n, r]),
        eu = s.useCallback(() => {
            d(n);
        }, [n, d]),
        ed = s.useCallback(() => {
            y.default.track(L.HAw.IMAGE_HOVERED, {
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
                          (0, l.jsx)(O, {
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
                    className: Z ? M.yR : M.Yg,
                    focusProps: { offset: { bottom: 4 } },
                    onClick: () => r(n),
                    "aria-label": P.intl.string(P.t["0+xZH0"]),
                    children: (0, l.jsx)(m.XSmallIcon, { size: "xs", color: "currentColor" }),
                })
            );
        }, [W, a, Z, ei, J, er, et, ea, n, eo, eu, o, q, r, Q]);
    if (B)
        return (0, l.jsx)(h._, {
            className: w,
            readyState: L.Rv1.READY,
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
            return (0, l.jsx)(j.G.Consumer, {
                children: (e) =>
                    (0, l.jsx)(I, {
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
            return (0, l.jsx)(_, {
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
            return (0, l.jsx)(v, {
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
            return (0, l.jsx)(T, {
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
                C = r(n, (0, I.P)(i)),
                [j, A] = s.useState(C),
                [E, y] = s.useState(null != C);
            C !== j && (A(C), y(null != C));
            let L = (0, g.qZ)(C),
                P = u === S.d.MOSAIC,
                T = !P && ((null != h && h < 200) || (null != x && x < 50)),
                O = "IMAGE" === p || "VIDEO" === p || "CLIP" === p,
                U = (0, v.Xg)(p),
                w = d && null != C && (0, g.j8)(h, x),
                [R, k] = s.useState(!1);
            function H() {
                k(!0);
            }
            function D() {
                k(!1);
            }
            function W() {
                let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                return (0, l.jsx)(b, {
                    ...m,
                    item: n,
                    message: i,
                    getObscureReason: r,
                    isSingleMosaicItem: d,
                    hiddenSpoilers: e,
                    className: a()(t, M.bq, {
                        [M.cd]: E && !T,
                        [M.rP]: E && C === f.Oc.SPOILER,
                        [M.xu]: E && null != C && f._K.has(C),
                        [M.sC]: E && e,
                        [M.mG]: E && T,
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
                className: a()(M.wO, { [M.xV]: O, [M.D$]: o, [M.UI]: P, [M.JP]: P && U }),
                children:
                    null != C
                        ? (0, l.jsx)(_.Ay, {
                              type: _.Ay.Types.ATTACHMENT,
                              inline: T,
                              reason: C,
                              isSingleMosaicItem: d,
                              obscured: E,
                              containerStyles: (function (e, t, n) {
                                  if (!t) return;
                                  let l = e.width;
                                  if (void 0 !== e.width && void 0 !== e.height) {
                                      let { width: t } = (0, N.Uj)({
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
                              })(n, O, u),
                              obscurityControlClassName: a()({ [M.yi]: "VIDEO" === p && d && !E && R }),
                              onToggleObscurity: () => y((e) => !e),
                              children: (e) => W(e),
                          })
                        : W(),
            });
        },
        rC: function (e, t) {
            return {
                uniqueId: e.id,
                originalItem: e,
                type: (0, v.NI)(e, t),
                downloadUrl: e.url,
                height: e.height,
                width: e.width,
                spoiler: (0, r.Lt)(e.flags ?? 0, L.sbO.IS_SPOILER),
                contentType: e.content_type,
                srcIsAnimated: (0, r.Lt)(e.flags ?? 0, L.sbO.IS_ANIMATED),
            };
        },
        zB: O,
    },
);
