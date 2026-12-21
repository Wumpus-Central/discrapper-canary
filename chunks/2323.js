n.d(t, { default: () => e2 });
var i,
    l = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    o = n(935462),
    c = n(717421),
    u = n(231723),
    d = n(821609),
    m = n(803842),
    f = n(652215);
let p = {
        ...{ [f.IWg.MODAL_CAROUSEL_NEXT]: m.$0, [f.IWg.MODAL_CAROUSEL_PREV]: m.$4, [f.IWg.CLOSE_MODAL]: m.cu },
        [f.IWg.MODAL_CAROUSEL_SPACE]: m.gT,
    },
    h = { [f.IWg.CLOSE_MODAL]: m.cu };
var g = n(775121),
    E = n(775602),
    x = n(203982),
    A = n(700331),
    y = n(454290),
    j = n(548411),
    C = n(554830),
    I = n(930125),
    b = n(338717),
    N = n(282108),
    O = n(302031),
    _ = n(267102),
    S = n(452282),
    v = n(967758),
    T = n(415097),
    M = n(855986),
    D = n(676737),
    L = (((i = {}).DEFAULT = "DEFAULT"), (i.FOCUS_SENSITIVE = "FOCUS_SENSITIVE"), (i.PINNED = "PINNED"), i);
let P = r.memo(function (e) {
    let { children: t, mode: n = "DEFAULT" } = e,
        { zoomed: i } = (0, y.Q)(),
        l = (0, M.bG)([E.Ay], () => E.Ay.keyboardModeEnabled);
    return t(s()(D.E3, { [D.R]: i && !l && "PINNED" !== n, [D.rB]: "FOCUS_SENSITIVE" === n }));
});
var k = n(827045);
let R = r.memo(function (e) {
    let { items: t, currentIndex: n, children: i } = e,
        a = t[n],
        o = t.length > 1,
        c = (0, _._o)(),
        u = (0, v.A)(o, { width: a.width, height: a.height }, c),
        [d, m] = r.useState(0);
    return (
        r.useEffect(() => {
            function e() {
                return m((e) => e + 1);
            }
            return (c.addEventListener("resize", e), () => c.removeEventListener("resize", e));
        }, [c]),
        r.useEffect(() => {
            if (t.length > 1) {
                let e = t[(0, S.U3)(n - 1, t.length)],
                    i = t[(0, S.U3)(n + 1, t.length)];
                ((0, T.Z)(e, !0), t.length > 2 && (0, T.Z)(i, !0));
            }
        }, [n, t]),
        (0, l.jsx)(P, {
            mode: L.PINNED,
            children: (e) =>
                (0, l.jsx)("div", {
                    className: s()(k.k4, e),
                    children: (0, l.jsx)(
                        "div",
                        { children: u.width > 0 && u.height > 0 && i(u.width, u.height) },
                        a.url,
                    ),
                }),
        })
    );
});
var w = n(331322),
    U = n(87221),
    V = n(516521),
    G = n(939249),
    W = n(607470),
    X = n(619517),
    F = n(644447),
    z = n(541041),
    q = n(838541),
    H = n(146587),
    B = n(280462);
function Z(e) {
    return `media-view-scroll-thumbnail-${e}`;
}
let K = r.memo(function (e) {
    let { item: t, enabledContentHarmTypeFlags: n = 0 } = e,
        i = (function (e) {
            if ("IMAGE" === e.type) return (0, F.E)({ proxyURL: e.proxyUrl, url: e.url });
            if ("VIDEO" === e.type) {
                if (null != e.poster) return e.poster;
                if (null != e.proxyUrl) return (0, z.VZ)(e.proxyUrl);
            }
            return null;
        })(t);
    return null == i && "VIDEO" === t.type
        ? (0, l.jsx)(W.A, {
              src: `${t.url}#t=1`,
              preload: "metadata",
              muted: !0,
              style: { width: 40, height: 40, objectFit: "cover" },
          })
        : null == i
          ? null
          : (0, N.qo)({ type: I.D.GenericMedia, media: t }, n)
            ? (0, l.jsx)(w.B, {
                  align: "center",
                  justify: "center",
                  className: B.cd,
                  style: { width: 40, height: 40 },
                  children: (0, l.jsx)(U.ImageWarningIcon, { size: "sm", color: "white" }),
              })
            : (0, l.jsx)(X.A, {
                  width: t.width ?? 40,
                  height: t.height ?? 40,
                  maxWidth: 40,
                  maxHeight: 40,
                  useFullWidth: !0,
                  src: i,
                  shouldAnimate: !1,
                  shouldRenderAccessory: !1,
                  srcIsAnimated: t.srcIsAnimated,
                  alt: t.alt,
                  mediaLayoutType: q.d.MOSAIC,
              });
});
function Q(e) {
    let { items: t, currentIndex: n, onGalleryItemClick: i, className: a, enabledContentHarmTypeFlags: o } = e,
        c = r.useRef(null);
    return (
        r.useLayoutEffect(() => {
            let e = document.getElementById(Z(n));
            null != c.current &&
                null != e &&
                c.current.scrollIntoViewNode({ node: e, animate: !E.Ay.useReducedMotion, padding: 20 });
        }, [n]),
        (0, l.jsx)("div", {
            className: s()(B.IL, a),
            children: (0, l.jsx)(V.Ch, {
                orientation: "horizontal",
                className: s()(B.nV, a),
                ref: c,
                onClick: (e) => e.stopPropagation(),
                children: t.map((e, r) => {
                    let a = r === n,
                        c = a ? H.t["qv/U5V"] : H.t.zviMAG;
                    return (0, l.jsx)(
                        G.D,
                        {
                            id: Z(r),
                            className: s()(B.Qq, { [B.AD]: !a, [B.$1]: 0 === r, [B.HV]: r === t.length - 1 }),
                            "aria-label": H.intl.formatToPlainString(c, { pageNumber: r + 1, totalPages: t.length }),
                            onClick: () => i(r),
                            children: (0, l.jsx)(K, { item: e, enabledContentHarmTypeFlags: o }),
                        },
                        r,
                    );
                }),
            }),
        })
    );
}
var J = n(866665),
    Y = n(250109);
function $(e) {
    let { onClick: t, icon: n, tooltip: i, className: r } = e,
        a = n({ color: "currentColor", size: "custom", width: 20, height: 20 });
    return (0, l.jsx)(J.m, {
        text: i,
        position: "bottom",
        children: (0, l.jsx)(G.D, {
            onClick: (e) => {
                t(e);
            },
            "aria-label": i,
            className: s()(Y.x, r),
            children: (0, l.jsx)("div", { className: Y.h, children: a }),
        }),
    });
}
var ee = n(418450);
function et(e) {
    let { children: t, isObscured: n, src: i } = e,
        [a, o] = r.useState(!1),
        c = r.useCallback(() => {
            o((e) => !e);
        }, []);
    return n
        ? (0, l.jsx)(O.Bs.Provider, {
              value: a,
              children: (0, l.jsx)(
                  O.Ay,
                  {
                      type: O.Ay.Types.ATTACHMENT,
                      reason: b.Oc.EXPLICIT_CONTENT,
                      obscured: !0,
                      isSingleMosaicItem: !0,
                      onToggleObscurity: c,
                      children: (e) => (0, l.jsx)("div", { className: s()(ee.JT, { [ee.Qr]: e }), children: t(e) }),
                  },
                  i,
              ),
          })
        : (0, l.jsx)(l.Fragment, { children: t(!1) });
}
function en(e) {
    let {
            items: t,
            onIndexChange: n,
            startIndex: i = 0,
            enabledContentHarmTypeFlags: a = 0,
            shouldHideMediaOptions: o = !1,
        } = e,
        [c, u] = r.useState(i),
        d = r.useRef(i),
        { zoomed: m, setZoomed: p } = (0, y.Q)(),
        h = r.useRef(null),
        g = r.useCallback(
            (e) => {
                var i;
                (u((e = ((e % (i = t.length)) + i) % i)), (d.current = e), n?.(e), p(!1));
            },
            [n, t, p],
        );
    r.useEffect(() => {
        function e() {
            return g(d.current + 1);
        }
        function t() {
            return g(d.current - 1);
        }
        function n(t) {
            let { repeat: n } = t,
                i = h.current;
            if (i?.hasPlayback() !== !0) return e();
            n || i.togglePlayback();
        }
        return (
            x._.subscribe(f.jej.MODAL_CAROUSEL_NEXT, e),
            x._.subscribe(f.jej.MODAL_CAROUSEL_PREV, t),
            x._.subscribe(f.jej.MODAL_CAROUSEL_SPACE, n),
            () => {
                (x._.unsubscribe(f.jej.MODAL_CAROUSEL_NEXT, e),
                    x._.unsubscribe(f.jej.MODAL_CAROUSEL_PREV, t),
                    x._.unsubscribe(f.jej.MODAL_CAROUSEL_SPACE, n));
            }
        );
    }, [g, p]);
    let E = t[c],
        b = (0, N.qo)({ type: I.D.GenericMedia, media: E }, a),
        O = o
            ? (e) => {
                  (e.stopPropagation(), e.preventDefault());
              }
            : () => A.l.markActionPerformed(A.N.CONTEXT_MENU_OPENED),
        _ = t.length > 1;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(P, {
                children: (e) =>
                    _
                        ? (0, l.jsxs)(l.Fragment, {
                              children: [
                                  (0, l.jsx)($, {
                                      onClick: (e) => {
                                          (e.stopPropagation(), x._.dispatch(f.jej.MODAL_CAROUSEL_PREV));
                                      },
                                      icon: j.ArrowLargeLeftIcon,
                                      tooltip: H.intl.string(H.t.vgfxaA),
                                      className: s()(ee.vi, e),
                                  }),
                                  (0, l.jsx)($, {
                                      onClick: (e) => {
                                          (e.stopPropagation(), x._.dispatch(f.jej.MODAL_CAROUSEL_NEXT));
                                      },
                                      icon: C.ArrowLargeRightIcon,
                                      tooltip: H.intl.string(H.t.XiOHRX),
                                      className: s()(ee.f8, e),
                                  }),
                              ],
                          })
                        : void 0,
            }),
            (0, l.jsx)(R, {
                items: t,
                currentIndex: c,
                children: (e, t) =>
                    (0, l.jsx)(et, {
                        isObscured: !m && b,
                        src: E.url,
                        children: (n) =>
                            (0, l.jsx)(z.Ay, {
                                media: E,
                                playbackRef: h,
                                maxWidth: e,
                                maxHeight: t,
                                obscured: n,
                                onContextMenu: O,
                            }),
                    }),
            }),
            _ &&
                (0, l.jsx)(P, {
                    children: (e) =>
                        (0, l.jsx)(Q, {
                            items: t,
                            currentIndex: c,
                            onGalleryItemClick: g,
                            className: e,
                            enabledContentHarmTypeFlags: a,
                        }),
                }),
        ],
    });
}
var ei = n(778712),
    el = n(346055),
    er = n(789645),
    ea = n(966327),
    es = n(427930),
    eo = n(386467),
    ec = n(776579),
    eu = n(943220),
    ed = n(734057),
    em = n(661191),
    ef = n(192308),
    ep = n(408278),
    eh = n(92259),
    eg = n(218429),
    eE = n(292801),
    ex = n(858899),
    eA = n(32880),
    ey = n(811893),
    ej = n(165862),
    eC = n(477782),
    eI = n(624479),
    eb = n(173936),
    eN = n(954040),
    eO = n(365199),
    e_ = n(781345),
    eS = n(50268),
    ev = n(843626),
    eT = n(294454),
    eM = n(803316),
    eD = n(465856),
    eL = n(253932),
    eP = n(957565),
    ek = n(255438),
    eR = n(421682),
    ew = n(723702),
    eU = n(253400),
    eV = n(256905),
    eG = n(610365);
function eW() {
    (0, ef.Oo)(eV.K);
}
function eX(e) {
    let { tooltipText: t, ...n } = e;
    return (0, l.jsx)(J.m, {
        text: t,
        position: "bottom",
        asContainer: !0,
        children: (0, l.jsx)(ep.K, { variant: "icon-only", "aria-label": t, size: "sm", ...n }),
    });
}
function eF() {
    let { zoomed: e, setZoomed: t } = (0, y.Q)();
    return (0, l.jsx)(eX, {
        onClick: () => {
            (A.l.markActionPerformed(e ? A.N.ZOOM_OUT_BUTTON_PRESSED : A.N.ZOOM_IN_BUTTON_PRESSED), t(!e));
        },
        tooltipText: e ? H.intl.string(H.t.vOFof8) : H.intl.string(H.t.Kt4gZ6),
        icon: e ? eh.MagnifyingGlassMinusIcon : eg.MagnifyingGlassPlusIcon,
    });
}
function ez(e) {
    let { item: t } = e,
        n = t.sourceMetadata?.message,
        i = t.sourceMetadata?.identifier,
        a = r.useCallback(() => {
            if (null != n && null != i) {
                if ((A.l.markActionPerformed(A.N.FORWARD_PRESSED), "embed" === i.type))
                    return void (0, eT.fO)({
                        message: n,
                        source: "media-viewer",
                        forwardOptions: { onlyEmbedIndices: [i.embedIndex] },
                        onRequestSent: eW,
                    });
                (0, eT.fO)({
                    message: n,
                    source: "media-viewer",
                    forwardOptions: { onlyAttachmentIds: [i.attachmentId] },
                    onRequestSent: eW,
                });
            }
        }, [n, i]);
    return null != n && null != i && (0, ev.p)(n)
        ? (0, l.jsx)(eX, { onClick: a, tooltipText: H.intl.string(H.t.I3ltXO), icon: eE.ArrowAngleRightUpIcon })
        : null;
}
function eq(e) {
    let { item: t } = e,
        [n, i] = r.useState(!1),
        { onDownload: a } = t,
        s = (0, eM.bc)(t.original, t.url),
        o = "VIDEO" === t.type,
        c = "IMAGE" === t.type,
        u = null != t.children,
        d = (0, eM.e7)(s, t.contentType, t.originalContentType);
    if (!(null != a || o || (ew.isPlatformEmbedded && !u && c && d))) return null;
    let m = (0, eM.XW)(s, t.contentType, t.originalContentType, "png");
    return (0, l.jsx)(eX, {
        onClick: async function () {
            if ((A.l.markActionPerformed(A.N.SAVE_MEDIA_PRESSED), null != a)) {
                i(!0);
                try {
                    await a();
                } catch (e) {
                    (0, ex.P0)({ text: H.intl.string(H.t["8Ve/S0"]), variant: "critical" });
                } finally {
                    i(!1);
                }
                return;
            }
            if ("VIDEO" === t.type) {
                let e = (0, z.G6)(t),
                    n = null != e ? (0, e_.b)(e.url) : null;
                if (null != n) {
                    i(!0);
                    try {
                        await n;
                    } finally {
                        i(!1);
                    }
                    return;
                }
                (0, eR.h)({ href: m });
            }
            if ("IMAGE" === t.type) {
                i(!0);
                try {
                    let e = await eU.Ay.saveImage(m, t.contentType, "png");
                    if (e === eU._0.ERRORED) throw Error(`DesktopNativeUtils.saveImage errored for ${m}`);
                    e === eU._0.SAVED &&
                        (A.l.trackMediaViewerImageSaved({ url: m, success: !0 }),
                        (0, ex.P0)({ text: H.intl.string(H.t.cqpdJW), variant: "success" }));
                } catch (e) {
                    (A.l.trackMediaViewerImageSaved({ url: m, success: !1 }),
                        (0, ex.P0)({ text: H.intl.string(H.t["8Ve/S0"]), variant: "critical" }));
                } finally {
                    i(!1);
                }
            }
        },
        tooltipText: H.intl.string("VIDEO" === t.type ? H.t.JVuuz3 : H.t["S/xNKV"]),
        loading: n,
        icon: eA.DownloadIcon,
    });
}
function eH(e) {
    let { item: t } = e,
        n = (0, eM.bc)(t.original, t.url);
    if (!(0, eM.fW)(n)) return null;
    let i = (0, eM.XW)(n, t.contentType, t.originalContentType);
    return (0, l.jsx)(eX, {
        onClick: () => {
            (A.l.markActionPerformed(A.N.OPEN_LINK_PRESSED),
                A.l.trackMediaViewerLinkOpened({ href: i }),
                (0, eR.h)({ href: i }));
        },
        tooltipText: H.intl.string(H.t.q5jLJB),
        icon: ey.WindowLaunchIcon,
    });
}
function eB(e) {
    let { item: t, canCopyImage: n, canCopyLink: i, onClose: r, onSelect: a, src: s } = e,
        o = t.sourceMetadata?.identifier?.type === "attachment" ? t.sourceMetadata.identifier.attachmentId : null,
        c = (0, eS.A)({ id: o, label: H.intl.string(H.t.nwg3lR) }),
        u = (function (e) {
            let { alt: t, sourceMetadata: n, width: i, height: r } = e,
                a = eZ(H.intl.string(H.t.ILJuBq), "name", { subtextLineClamp: 1 }),
                s = eZ(H.intl.string(H.t["3Nf9u2"]), "size"),
                o = eZ(H.intl.string(H.t.eOB2eR), "alt", { subtextLineClamp: 2 });
            if (n?.identifier?.type !== "attachment") return null;
            let c = (0, eD.A)(n.identifier),
                u = (0, ek.Xq)(n.identifier.size / 1e3);
            return (0, l.jsxs)(
                eC.Dr,
                {
                    id: "media-viewer-details",
                    label: H.intl.string(H.t.sqBLa9),
                    children: [
                        a(c),
                        s(H.intl.formatToPlainString(H.t.DTdonA, { width: i, height: r, fileSize: u })),
                        o(t),
                    ],
                },
                "media-viewer-details",
            );
        })(t),
        d = (function (e) {
            let { item: t, canCopyImage: n, canCopyLink: i, src: r } = e;
            return (0, l.jsxs)(eC.rX, {
                children: [
                    n &&
                        (0, l.jsx)(
                            eC.Dr,
                            {
                                label: H.intl.string(H.t.tvUqWn),
                                id: "media-viewer-copy-image",
                                icon: eI.CopyIcon,
                                leadingAccessory: { type: "icon", icon: eI.CopyIcon },
                                action: async function () {
                                    A.l.markActionPerformed(A.N.COPY_IMAGE_PRESSED);
                                    let e = (0, eM.XW)(r, t.contentType, t.originalContentType, "png");
                                    try {
                                        (await eU.Ay.copyImage(e, t.originalContentType ?? t.contentType),
                                            A.l.trackMediaViewerImageCopied({ url: e, success: !0 }),
                                            (0, ex.P0)({ text: H.intl.string(H.t.bhUpvC), variant: "success" }));
                                    } catch (t) {
                                        (A.l.trackMediaViewerImageCopied({ url: e, success: !1 }),
                                            (0, ex.P0)({ text: H.intl.string(H.t.PTPbjx), variant: "critical" }));
                                    }
                                },
                            },
                            "media-viewer-copy-image",
                        ),
                    i &&
                        (0, l.jsx)(
                            eC.Dr,
                            {
                                id: "media-viewer-copy-link",
                                label: H.intl.string(H.t["92CPQ+"]),
                                icon: eb.LinkIcon,
                                leadingAccessory: { type: "icon", icon: eb.LinkIcon },
                                action: function () {
                                    A.l.markActionPerformed(A.N.COPY_LINK_PRESSED);
                                    let e = (0, eM.XW)(r, t.contentType, t.originalContentType);
                                    (0, eP.C)(
                                        e,
                                        () => {
                                            (A.l.trackMediaViewerLinkCopied({ href: e, success: !0 }),
                                                (0, ex.P0)({ text: H.intl.string(H.t["L/PwZf"]), variant: "success" }));
                                        },
                                        () => {
                                            (A.l.trackMediaViewerLinkCopied({ href: e, success: !1 }),
                                                (0, ex.P0)({ text: H.intl.string(H.t.uVV00B), variant: "critical" }));
                                        },
                                    );
                                },
                            },
                            "media-viewer-copy-link",
                        ),
                ],
            });
        })({ item: t, canCopyImage: n, canCopyLink: i, src: s });
    return (0, l.jsxs)(ej.W, {
        "data-menu-migrated": !0,
        navId: "image-menu",
        "aria-label": "placeholder",
        onClose: r,
        onSelect: a,
        children: [d, u, c],
    });
}
function eZ(e, t, n) {
    let i = r.useCallback((e) => {
        (0, eP.C)(e, () => (0, ex.P0)({ text: H.intl.string(H.t.mGZ66D), variant: "success" }));
    }, []);
    return (r) => (null != r ? (0, l.jsx)(eC.Dr, { action: () => i(r), label: e, subtext: r, id: t, ...n }, t) : null);
}
function eK(e) {
    let { item: t } = e,
        n = r.useRef(null),
        [i, a] = r.useState(!1),
        s = eL.Q_.useSetting(),
        o = "IMAGE" === t.type,
        c = null == t.children,
        u = !t.animated,
        d = (0, eM.bc)(t.original, t.url),
        m = (0, eM.PK)(d, t.contentType, t.originalContentType),
        f = o && c && u && m,
        p = (0, eM.fW)(d);
    return s || f || p || t.sourceMetadata?.identifier?.type === "attachment"
        ? (0, l.jsx)(eN.Y, {
              targetElementRef: n,
              shouldShow: i,
              align: "left",
              position: "top",
              spacing: 18,
              onRequestClose: () => a(!1),
              animation: eN.Y.Animation.NONE,
              renderPopout: () =>
                  (0, l.jsx)(eB, { item: t, canCopyImage: f, canCopyLink: p, onClose: () => a(!1), src: d }),
              children: (e) => {
                  let { onClick: t } = e;
                  return (0, l.jsx)(eX, {
                      buttonRef: n,
                      tooltipText: H.intl.string(H.t["UKOtz+"]),
                      onClick: () => {
                          (A.l.markActionPerformed(A.N.MORE_BUTTON_PRESSED), a(!i));
                      },
                      icon: eO.MoreHorizontalIcon,
                  });
              },
          })
        : null;
}
let eQ = r.memo(function (e) {
    let { item: t, hideMediaOptions: n } = e,
        i = (0, M.bG)([E.Ay], () => E.Ay.keyboardModeEnabled),
        a = r.useRef(null),
        o = r.useCallback(() => {
            !i && a.current?.contains(document.activeElement) && document.activeElement.blur();
        }, [i]);
    return (
        ("IMAGE" === t.type || !n || null != t.onDownload) &&
        (0, l.jsx)(P, {
            mode: L.FOCUS_SENSITIVE,
            children: (e) =>
                (0, l.jsxs)("div", {
                    ref: a,
                    className: s()(eG.uu, e),
                    onClick: (e) => e.stopPropagation(),
                    onMouseLeave: o,
                    children: [
                        "IMAGE" === t.type && (0, l.jsx)(eF, {}),
                        !n && (0, l.jsx)(ez, { item: t }),
                        (!n || null != t.onDownload) && (0, l.jsx)(eq, { item: t }, t.url),
                        !n &&
                            (0, l.jsxs)(l.Fragment, {
                                children: [(0, l.jsx)(eH, { item: t }), (0, l.jsx)(eK, { item: t })],
                            }),
                    ],
                }),
        })
    );
});
var eJ = n(125256);
let eY = r.memo(function (e) {
    let { message: t } = e,
        n = (0, M.bG)([ed.A], () => ed.A.getChannel(t.channel_id));
    if (null == n) return null;
    let i = (0, es.A)(t) ? new Date(em.default.extractTimestamp(t.id)) : t.timestamp;
    return (0, l.jsx)(P, {
        children: (e) =>
            (0, l.jsxs)(eo.A.Provider, {
                value: n.guild_id,
                children: [
                    (0, l.jsx)(ea.A, { user: t.author, size: ei._3.SIZE_40, className: s()(eJ.Du, e) }),
                    (0, l.jsxs)("div", {
                        className: s()(eJ.cy, e),
                        children: [
                            (0, l.jsx)(el.M, {
                                children: (0, l.jsx)("div", {
                                    className: eJ.mG,
                                    children: (0, l.jsx)(eu.A, { className: eJ.fh, message: t, channel: n }),
                                }),
                            }),
                            (0, l.jsx)(ec.A, { timestamp: i, className: eJ.vE, tooltipPosition: "bottom" }),
                        ],
                    }),
                ],
            }),
    });
});
function e$(e) {
    let { item: t, hideMediaOptions: n, onClose: i } = e,
        r = t.sourceMetadata?.message;
    return (0, l.jsxs)("div", {
        className: eJ.XV,
        children: [
            null != r && (0, l.jsx)(eY, { message: r }),
            (0, l.jsx)(eQ, { item: t, hideMediaOptions: n }),
            (0, l.jsx)(P, {
                mode: L.PINNED,
                children: (e) =>
                    (0, l.jsx)($, {
                        onClick: i,
                        icon: er.XSmallIcon,
                        tooltip: H.intl.string(H.t.cpT0Cq),
                        className: s()(eJ.b, e),
                    }),
            }),
        ],
    });
}
var e0 = n(700535);
function e1(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    !0 === n || E.Ay.useReducedMotion ? e.set(t) : e.start(t);
}
function e2(e) {
    let {
            onClose: t,
            onIndexChange: n,
            items: i,
            startingIndex: a,
            enabledContentHarmTypeFlags: m,
            shouldHideMediaOptions: j = !1,
            transitionState: C,
            ...I
        } = e,
        [b, N] = r.useState(a ?? 0),
        [O, _] = r.useState(!1),
        [S, v] = (0, c.z)(() => ({
            scale: E.Ay.useReducedMotion ? 1 : 0.9,
            x: 0,
            y: 0,
            config: { friction: 30, tension: 300 },
        })),
        T = r.useRef(null);
    r.useEffect(() => {
        if (null != t)
            return (
                x._.subscribe(f.jej.MEDIA_MODAL_CLOSE, t),
                () => {
                    x._.unsubscribe(f.jej.MEDIA_MODAL_CLOSE, t);
                }
            );
    }, [t]);
    let M = r.useRef(null);
    (r.useEffect(() => {
        if (C !== M.current)
            switch (((M.current = C), C)) {
                case u.ip.ENTERING:
                    e1(S.scale, 1);
                    break;
                case u.ip.EXITING:
                    E.Ay.useReducedMotion || (e1(S.x, 0), e1(S.y, 0), e1(S.scale, 0.9));
            }
    }, [C, S]),
        C === u.ip.HIDDEN && O && (_(!1), S.x.set(0), S.y.set(0), S.scale.set(1)),
        r.useEffect(() => {
            function e() {
                (g.A.disable(), C === u.ip.ENTERED ? g.A.enableTemp(p) : g.A.enableTemp(h));
            }
            function t() {
                g.A.disableTemp();
            }
            (C === u.ip.ENTERED && (g.A.disable(), g.A.enableTemp(p)),
                C === u.ip.HIDDEN && (g.A.disable(), g.A.enableTemp(h)));
            let n = T.current?.ownerDocument?.defaultView;
            return (
                n?.addEventListener("focus", e),
                n?.addEventListener("blur", t),
                () => {
                    (n?.removeEventListener("focus", e), n?.removeEventListener("blur", t), g.A.disableTemp());
                }
            );
        }, [C]));
    let D = r.useCallback(
            (e) => {
                (N(e), n?.(e), A.l.markActionPerformed(A.N.SELECTED_ITEM_CHANGE));
            },
            [n],
        ),
        L = r.useMemo(
            () => ({
                scale: S.scale,
                x: S.x,
                y: S.y,
                setScale(e, t) {
                    e1(S.scale, e, t?.immediate);
                },
                setOffset(e, t, n) {
                    (e1(S.x, e, n?.immediate), e1(S.y, t, n?.immediate));
                },
                zoomed: O,
                setZoomed(e) {
                    (_(e), e1(S.scale, e ? 2.5 : 1), e || (e1(S.x, 0), e1(S.y, 0)));
                },
            }),
            [O, S],
        );
    return (0, l.jsx)(d.N, {
        theme: f.NJ8.ONYX,
        children: (e) =>
            (0, l.jsx)(o.EO, {
                "data-migration-pending": !0,
                hideShadow: !0,
                className: s()(e0.O, e),
                transitionState: C,
                ...I,
                size: o.rI.DYNAMIC,
                animation: o.WM.SUBTLE,
                fullscreenOnMobile: !1,
                onClick: t,
                "aria-label": H.intl.string(H.t.AMTX3j),
                parentComponent: "MediaViewerModal",
                children: (0, l.jsxs)(y.f.Provider, {
                    value: L,
                    children: [
                        (0, l.jsx)(e$, { item: i[b], hideMediaOptions: j, onClose: t }),
                        (0, l.jsx)("div", { style: { display: "none" }, ref: T }),
                        (0, l.jsx)(en, {
                            items: i,
                            startIndex: b,
                            onIndexChange: D,
                            enabledContentHarmTypeFlags: m,
                            shouldHideMediaOptions: j,
                        }),
                    ],
                }),
            }),
    });
}
