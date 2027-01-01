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
let h = {
        ...{ [f.IWg.MODAL_CAROUSEL_NEXT]: m.$0, [f.IWg.MODAL_CAROUSEL_PREV]: m.$4, [f.IWg.CLOSE_MODAL]: m.cu },
        [f.IWg.MODAL_CAROUSEL_SPACE]: m.gT,
    },
    p = { [f.IWg.CLOSE_MODAL]: m.cu };
var g = n(775121),
    E = n(775602),
    x = n(203982),
    y = n(700331),
    A = n(454290),
    j = n(548411),
    C = n(554830),
    I = n(930125),
    N = n(338717),
    b = n(282108),
    O = n(302031),
    _ = n(267102),
    S = n(452282),
    v = n(967758),
    M = n(415097),
    T = n(855986),
    D = n(676737),
    L = (((i = {}).DEFAULT = "DEFAULT"), (i.FOCUS_SENSITIVE = "FOCUS_SENSITIVE"), (i.PINNED = "PINNED"), i);
let P = r.memo(function (e) {
    let { children: t, mode: n = "DEFAULT" } = e,
        { zoomed: i } = (0, A.Q)(),
        l = (0, T.bG)([E.Ay], () => E.Ay.keyboardModeEnabled);
    return t(s()(D.E3, { [D.R]: i && !l && "PINNED" !== n, [D.rB]: "FOCUS_SENSITIVE" === n }));
});
var R = n(827045);
let k = r.memo(function (e) {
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
                ((0, M.Z)(e, !0), t.length > 2 && (0, M.Z)(i, !0));
            }
        }, [n, t]),
        (0, l.jsx)(P, {
            mode: L.PINNED,
            children: (e) =>
                (0, l.jsx)("div", {
                    className: s()(R.k4, e),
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
    H = n(838541),
    q = n(146587),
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
          : (0, b.qo)({ type: I.D.GenericMedia, media: t }, n)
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
                  mediaLayoutType: H.d.MOSAIC,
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
                        c = a ? q.t["qv/U5V"] : q.t.zviMAG;
                    return (0, l.jsx)(
                        G.D,
                        {
                            id: Z(r),
                            className: s()(B.Qq, { [B.AD]: !a, [B.$1]: 0 === r, [B.HV]: r === t.length - 1 }),
                            "aria-label": q.intl.formatToPlainString(c, { pageNumber: r + 1, totalPages: t.length }),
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
                      reason: N.Oc.EXPLICIT_CONTENT,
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
        { zoomed: m, setZoomed: h } = (0, A.Q)(),
        p = r.useRef(null),
        g = r.useCallback(
            (e) => {
                var i;
                (u((e = ((e % (i = t.length)) + i) % i)), (d.current = e), n?.(e), h(!1));
            },
            [n, t, h],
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
                i = p.current;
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
    }, [g, h]);
    let E = t[c],
        N = (0, b.qo)({ type: I.D.GenericMedia, media: E }, a),
        O = o
            ? (e) => {
                  (e.stopPropagation(), e.preventDefault());
              }
            : () => y.l.markActionPerformed(y.N.CONTEXT_MENU_OPENED),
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
                                      tooltip: q.intl.string(q.t.vgfxaA),
                                      className: s()(ee.vi, e),
                                  }),
                                  (0, l.jsx)($, {
                                      onClick: (e) => {
                                          (e.stopPropagation(), x._.dispatch(f.jej.MODAL_CAROUSEL_NEXT));
                                      },
                                      icon: C.ArrowLargeRightIcon,
                                      tooltip: q.intl.string(q.t.XiOHRX),
                                      className: s()(ee.f8, e),
                                  }),
                              ],
                          })
                        : void 0,
            }),
            (0, l.jsx)(k, {
                items: t,
                currentIndex: c,
                children: (e, t) =>
                    (0, l.jsx)(et, {
                        isObscured: !m && N,
                        src: E.url,
                        children: (n) =>
                            (0, l.jsx)(z.Ay, {
                                media: E,
                                playbackRef: p,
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
    eh = n(408278),
    ep = n(92259),
    eg = n(218429),
    eE = n(292801),
    ex = n(858899),
    ey = n(32880),
    eA = n(811893),
    ej = n(165862),
    eC = n(477782),
    eI = n(624479),
    eN = n(173936),
    eb = n(954040),
    eO = n(365199),
    e_ = n(781345),
    eS = n(50268),
    ev = n(843626),
    eM = n(294454),
    eT = n(803316),
    eD = n(465856),
    eL = n(253932),
    eP = n(957565),
    eR = n(255438),
    ek = n(421682),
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
        children: (0, l.jsx)(eh.K, { variant: "icon-only", "aria-label": t, size: "sm", ...n }),
    });
}
function eF() {
    let { zoomed: e, setZoomed: t } = (0, A.Q)();
    return (0, l.jsx)(eX, {
        onClick: () => {
            (y.l.markActionPerformed(e ? y.N.ZOOM_OUT_BUTTON_PRESSED : y.N.ZOOM_IN_BUTTON_PRESSED), t(!e));
        },
        tooltipText: e ? q.intl.string(q.t.vOFof8) : q.intl.string(q.t.Kt4gZ6),
        icon: e ? ep.MagnifyingGlassMinusIcon : eg.MagnifyingGlassPlusIcon,
    });
}
function ez(e) {
    let { item: t } = e,
        n = t.sourceMetadata?.message,
        i = t.sourceMetadata?.identifier,
        a = r.useCallback(() => {
            if (null != n && null != i) {
                if ((y.l.markActionPerformed(y.N.FORWARD_PRESSED), "embed" === i.type))
                    return void (0, eM.fO)({
                        message: n,
                        source: "media-viewer",
                        forwardOptions: { onlyEmbedIndices: [i.embedIndex] },
                        onRequestSent: eW,
                    });
                (0, eM.fO)({
                    message: n,
                    source: "media-viewer",
                    forwardOptions: { onlyAttachmentIds: [i.attachmentId] },
                    onRequestSent: eW,
                });
            }
        }, [n, i]);
    return null != n && null != i && (0, ev.p)(n)
        ? (0, l.jsx)(eX, { onClick: a, tooltipText: q.intl.string(q.t.I3ltXO), icon: eE.ArrowAngleRightUpIcon })
        : null;
}
function eH(e) {
    let { item: t } = e,
        [n, i] = r.useState(!1),
        { onDownload: a } = t,
        s = (0, eT.bc)(t.original, t.url),
        o = "VIDEO" === t.type,
        c = "IMAGE" === t.type,
        u = null != t.children,
        d = (0, eT.e7)(s, t.contentType, t.originalContentType);
    if (!(null != a || o || (ew.isPlatformEmbedded && !u && c && d))) return null;
    let m = (0, eT.XW)(s, t.contentType, t.originalContentType, "png");
    return (0, l.jsx)(eX, {
        onClick: async function () {
            if ((y.l.markActionPerformed(y.N.SAVE_MEDIA_PRESSED), null != a)) {
                i(!0);
                try {
                    await a();
                } catch (e) {
                    (0, ex.P0)({ text: q.intl.string(q.t["8Ve/S0"]), variant: "critical" });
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
                (0, ek.h)({ href: m });
            }
            if ("IMAGE" === t.type) {
                i(!0);
                try {
                    let e = await eU.Ay.saveImage(m, t.contentType, "png");
                    if (e === eU._0.ERRORED) throw Error(`DesktopNativeUtils.saveImage errored for ${m}`);
                    e === eU._0.SAVED &&
                        (y.l.trackMediaViewerImageSaved({ url: m, success: !0 }),
                        (0, ex.P0)({ text: q.intl.string(q.t.cqpdJW), variant: "success" }));
                } catch (e) {
                    (y.l.trackMediaViewerImageSaved({ url: m, success: !1 }),
                        (0, ex.P0)({ text: q.intl.string(q.t["8Ve/S0"]), variant: "critical" }));
                } finally {
                    i(!1);
                }
            }
        },
        tooltipText: q.intl.string("VIDEO" === t.type ? q.t.JVuuz3 : q.t["S/xNKV"]),
        loading: n,
        icon: ey.DownloadIcon,
    });
}
function eq(e) {
    let { item: t } = e,
        n = (0, eT.bc)(t.original, t.url);
    if (!(0, eT.fW)(n)) return null;
    let i = (0, eT.XW)(n, t.contentType, t.originalContentType);
    return (0, l.jsx)(eX, {
        onClick: () => {
            (y.l.markActionPerformed(y.N.OPEN_LINK_PRESSED),
                y.l.trackMediaViewerLinkOpened({ href: i }),
                (0, ek.h)({ href: i }));
        },
        tooltipText: q.intl.string(q.t.q5jLJB),
        icon: eA.WindowLaunchIcon,
    });
}
function eB(e) {
    let { item: t, canCopyImage: n, canCopyLink: i, onClose: r, onSelect: a, src: s } = e,
        o = t.sourceMetadata?.identifier?.type === "attachment" ? t.sourceMetadata.identifier.attachmentId : null,
        c = (0, eS.A)({ id: o, label: q.intl.string(q.t.nwg3lR) }),
        u = (function (e) {
            let { alt: t, sourceMetadata: n, width: i, height: r } = e,
                a = eZ(q.intl.string(q.t.ILJuBq), "name", { subtextLineClamp: 1 }),
                s = eZ(q.intl.string(q.t["3Nf9u2"]), "size"),
                o = eZ(q.intl.string(q.t.eOB2eR), "alt", { subtextLineClamp: 2 });
            if (n?.identifier?.type !== "attachment") return null;
            let c = (0, eD.A)(n.identifier),
                u = (0, eR.Xq)(n.identifier.size / 1e3);
            return (0, l.jsxs)(
                eC.Dr,
                {
                    id: "media-viewer-details",
                    label: q.intl.string(q.t.sqBLa9),
                    children: [
                        a(c),
                        s(q.intl.formatToPlainString(q.t.DTdonA, { width: i, height: r, fileSize: u })),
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
                                label: q.intl.string(q.t.tvUqWn),
                                id: "media-viewer-copy-image",
                                icon: eI.CopyIcon,
                                leadingAccessory: { type: "icon", icon: eI.CopyIcon },
                                action: async function () {
                                    y.l.markActionPerformed(y.N.COPY_IMAGE_PRESSED);
                                    let e = (0, eT.XW)(r, t.contentType, t.originalContentType, "png");
                                    try {
                                        (await eU.Ay.copyImage(e, t.originalContentType ?? t.contentType),
                                            y.l.trackMediaViewerImageCopied({ url: e, success: !0 }),
                                            (0, ex.P0)({ text: q.intl.string(q.t.bhUpvC), variant: "success" }));
                                    } catch (t) {
                                        (y.l.trackMediaViewerImageCopied({ url: e, success: !1 }),
                                            (0, ex.P0)({ text: q.intl.string(q.t.PTPbjx), variant: "critical" }));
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
                                label: q.intl.string(q.t["92CPQ+"]),
                                icon: eN.LinkIcon,
                                leadingAccessory: { type: "icon", icon: eN.LinkIcon },
                                action: function () {
                                    y.l.markActionPerformed(y.N.COPY_LINK_PRESSED);
                                    let e = (0, eT.XW)(r, t.contentType, t.originalContentType);
                                    (0, eP.C)(
                                        e,
                                        () => {
                                            (y.l.trackMediaViewerLinkCopied({ href: e, success: !0 }),
                                                (0, ex.P0)({ text: q.intl.string(q.t["L/PwZf"]), variant: "success" }));
                                        },
                                        () => {
                                            (y.l.trackMediaViewerLinkCopied({ href: e, success: !1 }),
                                                (0, ex.P0)({ text: q.intl.string(q.t.uVV00B), variant: "critical" }));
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
        (0, eP.C)(e, () => (0, ex.P0)({ text: q.intl.string(q.t.mGZ66D), variant: "success" }));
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
        d = (0, eT.bc)(t.original, t.url),
        m = (0, eT.PK)(d, t.contentType, t.originalContentType),
        f = o && c && u && m,
        h = (0, eT.fW)(d);
    return s || f || h || t.sourceMetadata?.identifier?.type === "attachment"
        ? (0, l.jsx)(eb.Y, {
              targetElementRef: n,
              shouldShow: i,
              align: "left",
              position: "top",
              spacing: 18,
              onRequestClose: () => a(!1),
              animation: eb.Y.Animation.NONE,
              renderPopout: () =>
                  (0, l.jsx)(eB, { item: t, canCopyImage: f, canCopyLink: h, onClose: () => a(!1), src: d }),
              children: (e) => {
                  let { onClick: t } = e;
                  return (0, l.jsx)(eX, {
                      buttonRef: n,
                      tooltipText: q.intl.string(q.t["UKOtz+"]),
                      onClick: () => {
                          (y.l.markActionPerformed(y.N.MORE_BUTTON_PRESSED), a(!i));
                      },
                      icon: eO.MoreHorizontalIcon,
                  });
              },
          })
        : null;
}
let eQ = r.memo(function (e) {
    let { item: t, hideMediaOptions: n } = e,
        i = (0, T.bG)([E.Ay], () => E.Ay.keyboardModeEnabled),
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
                        (!n || null != t.onDownload) && (0, l.jsx)(eH, { item: t }, t.url),
                        !n &&
                            (0, l.jsxs)(l.Fragment, {
                                children: [(0, l.jsx)(eq, { item: t }), (0, l.jsx)(eK, { item: t })],
                            }),
                    ],
                }),
        })
    );
});
var eJ = n(125256);
let eY = r.memo(function (e) {
    let { message: t } = e,
        n = (0, T.bG)([ed.A], () => ed.A.getChannel(t.channel_id));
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
                        tooltip: q.intl.string(q.t.cpT0Cq),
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
        [N, b] = r.useState(a ?? 0),
        [O, _] = r.useState(!1),
        [S, v] = (0, c.z)(() => ({
            scale: E.Ay.useReducedMotion ? 1 : 0.9,
            x: 0,
            y: 0,
            config: { friction: 30, tension: 300 },
        })),
        M = r.useRef(null);
    r.useEffect(() => {
        if (null != t)
            return (
                x._.subscribe(f.jej.MEDIA_MODAL_CLOSE, t),
                () => {
                    x._.unsubscribe(f.jej.MEDIA_MODAL_CLOSE, t);
                }
            );
    }, [t]);
    let T = r.useRef(null);
    (r.useEffect(() => {
        if (C !== T.current)
            switch (((T.current = C), C)) {
                case u.ip.ENTERING:
                    e1(S.scale, 1);
                    break;
                case u.ip.EXITING:
                    E.Ay.useReducedMotion || (e1(S.x, 0), e1(S.y, 0), e1(S.scale, 0.9));
            }
    }, [C, S]),
        C === u.ip.HIDDEN && O && (_(!1), S.x.set(0), S.y.set(0), S.scale.set(1)),
        r.useEffect(() => {
            let e = null;
            function t(t) {
                null != e && g.A.disableTemp(e);
                let n = { ...t };
                (g.A.disable(), g.A.enableTemp(n), (e = n));
            }
            function n() {
                null != e && (g.A.disableTemp(e), (e = null));
            }
            function i() {
                C === u.ip.ENTERED ? t(h) : (C === u.ip.HIDDEN || C === u.ip.ENTERING) && t(p);
            }
            function l() {
                n();
            }
            (C === u.ip.ENTERED && t(h), C === u.ip.HIDDEN && t(p));
            let r = M.current?.ownerDocument?.defaultView;
            return (
                r?.addEventListener("focus", i),
                r?.addEventListener("blur", l),
                () => {
                    (r?.removeEventListener("focus", i), r?.removeEventListener("blur", l), n());
                }
            );
        }, [C]));
    let D = r.useCallback(
            (e) => {
                (b(e), n?.(e), y.l.markActionPerformed(y.N.SELECTED_ITEM_CHANGE));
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
                "aria-label": q.intl.string(q.t.AMTX3j),
                parentComponent: "MediaViewerModal",
                children: (0, l.jsxs)(A.f.Provider, {
                    value: L,
                    children: [
                        (0, l.jsx)(e$, { item: i[N], hideMediaOptions: j, onClose: t }),
                        (0, l.jsx)("div", { style: { display: "none" }, ref: M }),
                        (0, l.jsx)(en, {
                            items: i,
                            startIndex: N,
                            onIndexChange: D,
                            enabledContentHarmTypeFlags: m,
                            shouldHideMediaOptions: j,
                        }),
                    ],
                }),
            }),
    });
}
