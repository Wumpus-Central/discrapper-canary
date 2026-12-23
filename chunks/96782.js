(n(938796), n(321073));
var l = n(477900),
    s = n(582128),
    i = n(503698),
    a = n.n(i),
    r = n(665260),
    o = n(855986),
    u = n(866665),
    d = n(939249),
    c = n(22231),
    m = n(241326),
    h = n(789645),
    x = n(251843),
    p = n(765671),
    C = n(781345),
    f = n(384015),
    g = n(390248),
    I = n(338717),
    A = n(33358),
    j = n(643612),
    _ = n(892414),
    E = n(908744),
    y = n(348049),
    N = n(207133),
    S = n(302031),
    v = n(734057),
    L = n(129230),
    P = n(515718),
    M = n(448381),
    T = n(838541),
    b = n(652215),
    O = n(146587),
    U = n(645970),
    w = n(562146);
function R(e) {
    let {
            mimeType: t,
            downloadURL: n,
            onRemoveItem: i,
            onEditItem: r,
            showDownload: o,
            isVisualMediaType: h,
            type: x,
            isSingleMosaicItem: g,
        } = e,
        I = s.useRef(null),
        [A, j] = s.useState(0);
    (0, p.i4)(I, (e) => {
        let { width: t } = e;
        null != t && j(Math.floor((t - 8) / 32));
    });
    let _ = "CLIP" === x && g,
        E = [];
    (null == r ||
        _ ||
        E.push(
            (0, l.jsx)(
                u.m,
                {
                    text: O.intl.string(O.t.Y8ujqr),
                    children: (0, l.jsx)(d.D, {
                        className: w.HF,
                        focusProps: { offset: 2 },
                        onClick: r,
                        "aria-label": O.intl.string(O.t.Y8ujqr),
                        children: (0, l.jsx)(c.PencilIcon, {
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
                    u.m,
                    {
                        text: O.intl.string(O.t["/XT3ij"]),
                        children: (0, l.jsx)(d.D, {
                            className: a()(w.HF, U.GC),
                            focusProps: { offset: 2 },
                            onClick: i,
                            "aria-label": O.intl.string(O.t["0+xZH0"]),
                            children: (0, l.jsx)(m.TrashIcon, {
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
        o &&
            !_ &&
            E.push(
                (0, l.jsx)(
                    u.m,
                    {
                        text: O.intl.string(O.t["1WjMbC"]),
                        children: (0, l.jsx)(f.A, {
                            target: "_blank",
                            rel: "noreferrer noopener",
                            className: w.HF,
                            iconClassName: U.qG,
                            focusProps: { offset: 2 },
                            href: n,
                            mimeType: t,
                            onDownload: "CLIP" === x ? () => (0, C.b)(n) : void 0,
                        }),
                    },
                    "download",
                ),
            ));
    let y = Math.max(0, E.length - A);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            A > 0 && E.length > 0 && (0, l.jsx)("div", { className: a()(w.aq, { [w.XE]: !h }), children: E.slice(y) }),
            (0, l.jsx)("div", { ref: I, className: w.St }),
        ],
    });
}
function k(e) {
    let {
            message: t,
            item: n,
            autoPlayGif: i,
            canRemoveItem: a,
            onRemoveItem: r,
            canEditItem: o,
            onEditItem: u,
            onClick: c,
            onSeekRequest: m,
            onOpenInMediaViewer: p,
            handlePreloadImage: C,
            onContextMenu: f,
            onPlay: g,
            renderImageComponent: I,
            renderVideoComponent: A,
            renderAudioComponent: _,
            renderPlaintextFilePreview: E,
            renderGenericFileComponent: y,
            renderVisualPlaceholderComponent: S,
            className: M,
            imgContainerClassName: w,
            imgClassName: k,
            focusable: H,
            hiddenSpoilers: D,
            mediaLayoutType: W,
            maxWidth: G,
            maxHeight: F,
            useFullWidth: V,
            isVisualMediaType: q,
            onVideoControlsShow: z,
            onVideoControlsHide: $,
            forcePlaceholder: X,
            isSingleMosaicItem: B,
            allowFullScreen: Q,
        } = e,
        { width: Y, height: K, spoiler: Z, type: J, contentType: ee } = n,
        [et, en] = s.useState(!1),
        el = t.getChannelId(),
        es = v.A.getChannel(el),
        ei = (0, N.A)(el),
        ea = s.useMemo(() => (null != ee && -1 !== ee.indexOf("/") ? ee.split("/") : ["unknown", "unknown"]), [ee]),
        er = !1;
    if (q) {
        (null == Y || null == K) && (er = !0);
        let e = (0, P.U8)({ width: Y ?? 0, height: K ?? 0, maxWidth: G ?? 550, maxHeight: F ?? 350 });
        !V && (e * (Y ?? 0) < 40 || e * (K ?? 0) < 40) && (er = !0);
    }
    let eo = s.useCallback(() => {
            r(n);
        }, [n, r]),
        eu = s.useCallback(() => {
            u(n);
        }, [n, u]),
        ed = s.useCallback(() => {
            L.default.track(b.HAw.IMAGE_HOVERED, {
                guild_id: es?.guild_id,
                channel_id: es?.id,
                image_recommendations_shown: !1,
            });
        }, [es]),
        ec = s.useCallback(() => {
            if (W === T.d.MOSAIC) {
                let e = (!ei && ["VIDEO", "CLIP", "AUDIO"].includes(J)) || "OTHER" === J;
                return er
                    ? null
                    : !et &&
                          (0, l.jsx)(R, {
                              mimeType: ea,
                              downloadURL: n.downloadUrl,
                              showDownload: e,
                              onRemoveItem: a ? eo : void 0,
                              onEditItem: o ? eu : void 0,
                              isVisualMediaType: q,
                              type: J,
                              isSingleMosaicItem: B,
                          });
            }
            return (
                a &&
                (0, l.jsx)(d.D, {
                    className: Z ? U.yR : U.Yg,
                    focusProps: { offset: { bottom: 4 } },
                    onClick: () => r(n),
                    "aria-label": O.intl.string(O.t["0+xZH0"]),
                    children: (0, l.jsx)(h.XSmallIcon, { size: "xs", color: "currentColor" }),
                })
            );
        }, [W, a, Z, ei, J, er, et, ea, n, eo, eu, o, q, r, B]);
    if (X)
        return (0, l.jsx)(x._, {
            className: M,
            readyState: b.Rv1.READY,
            src: "",
            width: Y ?? 350,
            height: K ?? 350,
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
                        width: Y,
                        height: K,
                        autoPlay: i && !D,
                        onClick: c,
                        onContextMenu: f,
                        shouldHideMediaOptions: ei,
                        renderAccessory: e,
                        renderAdjacentContent: ec,
                        containerClassName: M,
                        className: w,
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
            return (0, l.jsx)(A, {
                item: n,
                message: t,
                width: Y,
                height: K,
                onClick: c,
                onSeekRequest: m,
                onOpenInMediaViewer: p,
                onContextMenu: f,
                renderAdjacentContent: ec,
                naturalWidth: Y,
                naturalHeight: K,
                className: M,
                playable: H,
                responsive: !0,
                hiddenSpoilers: D,
                mediaLayoutType: W,
                maxWidth: G,
                maxHeight: F,
                useFullWidth: V,
                mimeType: ea,
                onControlsShow: z,
                onControlsHide: $,
                downloadable: !ei,
                isSingleMosaicItem: B,
                allowFullScreen: Q,
                onPlay: g,
            });
        case "VISUAL_PLACEHOLDER":
            if (null == S) return null;
            return (0, l.jsx)(S, {
                item: n,
                message: t,
                className: w,
                imageClassName: k,
                maxWidth: G,
                maxHeight: F,
                mediaLayoutType: W,
                useFullWidth: V,
            });
        case "AUDIO":
            return (0, l.jsx)(_, {
                item: n,
                message: t,
                className: M,
                playable: H,
                mimeType: ea,
                renderAdjacentContent: ec,
                onVolumeShow: () => en(!0),
                onVolumeHide: () => en(!1),
                onPlay: g,
            });
        case "PLAINTEXT_PREVIEW":
            return (0, l.jsx)(E, {
                item: n,
                message: t,
                className: M,
                onClick: c,
                onContextMenu: f,
                renderAdjacentContent: ec,
            });
        case "OTHER":
            return (0, l.jsx)(y, {
                item: n,
                message: t,
                className: M,
                onClick: c,
                onContextMenu: f,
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
                    mediaId: r,
                    getObscureReason: u,
                    useFullWidth: d,
                    mediaLayoutType: c,
                    isSingleMosaicItem: m,
                    displayGridItem: h,
                    ...x
                } = e,
                { width: p, height: C, type: f } = n,
                j = u(n, (0, A.P)(i)),
                N = s.useContext(_.Qc),
                v = (0, o.bG)(
                    [E.A],
                    () => {
                        if (null == N || null == r) return !1;
                        let e = E.A.getSession((0, y.Am)(N, r));
                        return e?.playing === !0 || e?.retained === !0;
                    },
                    [N, r],
                ),
                [L, b] = s.useState(j),
                [O, w] = s.useState(null != j && !v);
            j !== L && (b(j), w(null != j));
            let R = (0, g.qZ)(j),
                H = c === T.d.MOSAIC,
                D = !H && ((null != p && p < 200) || (null != C && C < 50)),
                W = "IMAGE" === f || "VIDEO" === f || "CLIP" === f,
                G = (0, M.Xg)(f),
                F = m && null != j && (0, g.j8)(p, C),
                [V, q] = s.useState(!1);
            function z() {
                q(!0);
            }
            function $() {
                q(!1);
            }
            function X() {
                let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                return (0, l.jsx)(k, {
                    ...x,
                    item: n,
                    message: i,
                    getObscureReason: u,
                    isSingleMosaicItem: m,
                    hiddenSpoilers: e,
                    className: a()(t, U.bq, {
                        [U.cd]: O && !D,
                        [U.rP]: O && j === I.Oc.SPOILER,
                        [U.xu]: O && null != j && I._K.has(j),
                        [U.sC]: O && e,
                        [U.mG]: O && D,
                    }),
                    focusable: !e,
                    mediaLayoutType: c,
                    useFullWidth: (!!F && !!e) || d,
                    isVisualMediaType: G,
                    onVideoControlsShow: z,
                    onVideoControlsHide: $,
                    forcePlaceholder: R && O,
                });
            }
            return (0, l.jsx)("div", {
                style: h ? { minWidth: 0, width: `${x.maxWidth}px` } : void 0,
                className: a()(U.wO, { [U.xV]: W, [U.D$]: d, [U.UI]: H, [U.JP]: H && G }),
                children:
                    null != j
                        ? (0, l.jsx)(S.Ay, {
                              type: S.Ay.Types.ATTACHMENT,
                              inline: D,
                              reason: j,
                              isSingleMosaicItem: m,
                              obscured: O,
                              containerStyles: (function (e, t, n) {
                                  if (!t) return;
                                  let l = e.width;
                                  if (void 0 !== e.width && void 0 !== e.height) {
                                      let { width: t } = (0, P.Uj)({
                                          width: e.width,
                                          height: e.height,
                                          maxWidth: 400,
                                          maxHeight: 300,
                                      });
                                      l = t;
                                  }
                                  return {
                                      ...(n !== T.d.MOSAIC && { maxWidth: l ?? "400px" }),
                                      width: "100%",
                                      height: "100%",
                                      justifySelf: "auto",
                                  };
                              })(n, W, c),
                              obscurityControlClassName: a()({ [U.yi]: "VIDEO" === f && m && !O && V }),
                              onToggleObscurity: () => w((e) => !e),
                              children: (e) => X(e),
                          })
                        : X(),
            });
        },
        rC: function (e, t) {
            return {
                uniqueId: e.id,
                originalItem: e,
                type: (0, M.NI)(e, t),
                downloadUrl: e.url,
                height: e.height,
                width: e.width,
                spoiler: (0, r.Lt)(e.flags ?? 0, b.sbO.IS_SPOILER),
                contentType: e.content_type,
                srcIsAnimated: (0, r.Lt)(e.flags ?? 0, b.sbO.IS_ANIMATED),
            };
        },
        zB: R,
    },
);
