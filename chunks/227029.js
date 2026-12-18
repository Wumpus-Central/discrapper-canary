(n.r(t), n.d(t, { default: () => em }));
var a = n(477900),
    i = n(582128),
    l = n(855986),
    r = n(834730),
    s = n(475825),
    o = n(385703),
    d = n(269082),
    c = n(485483),
    u = n(564228),
    m = n(665043);
(n(323874), n(14289), n(35956), n(938796));
var h = n(966608),
    f = n(155718),
    g = n(257249),
    p = n(679164),
    v = n(734057),
    x = n(596344),
    y = n(287809),
    I = n(147036),
    j = n(952604),
    k = n(857529),
    b = n(485389),
    A = n(979090);
let w = new Map();
function E(e) {
    let t = v.A.getChannel(e.channelId);
    return (0, b.L)() && null != t && (0, k.r)(t);
}
function C(e, t) {
    if (t?.id !== e.messageId || t.channel_id !== e.channelId || t.author.id !== j.CH) return;
    let n = e.attachmentId ?? ("attachment" === e.source.kind ? e.source.attachmentId : void 0),
        a = (0, A.Gt)(t)?.artifacts.find(
            (t) =>
                t.id === e.id ||
                (null != n && t.attachmentId === n) ||
                (null != e.normalizedUrl && e.normalizedUrl === t.normalizedUrl),
        );
    if (null == a) return;
    let i = t.attachments.find((e) => {
        let { id: t } = e;
        return t === a.attachmentId;
    });
    return null != i
        ? { kind: "attachment", message: t, attachment: { ...i, content_type: (0, A.k3)(a) } }
        : (function (e, t) {
              let n = e.source;
              if ("embed" === n.kind) {
                  let a = t.embeds[n.embedIndex],
                      i = null == a ? void 0 : (0, A.MR)(a)[n.mediaIndex];
                  return null != i
                      ? {
                            kind: "gallery",
                            message: t,
                            galleryItem: {
                                media: {
                                    url: i.url,
                                    proxyUrl: i.proxyURL ?? i.url,
                                    width: i.width,
                                    height: i.height,
                                    contentType: (0, A.k3)(e),
                                    placeholder: i.placeholder,
                                    placeholderVersion: i.placeholderVersion,
                                    loadingState: f.TD.LOADED_SUCCESS,
                                    flags: i.flags ?? 0,
                                },
                                description: i.description,
                            },
                        }
                      : void 0;
              }
              if ("attachment" === n.kind) {
                  let a = t.attachments.find((e) => {
                      let { id: t } = e;
                      return t === n.attachmentId;
                  });
                  return null == a
                      ? void 0
                      : { kind: "attachment", message: t, attachment: { ...a, content_type: (0, A.k3)(e) } };
              }
              let a = (0, g.p4)(t.components).get(n.componentId);
              if ("gallery" === n.kind && a?.type === f.I5.MEDIA_GALLERY) {
                  let i = a.items[n.itemIndex];
                  return null == i
                      ? void 0
                      : {
                            kind: "gallery",
                            message: t,
                            galleryItem: { ...i, media: { ...i.media, contentType: (0, A.k3)(e) } },
                        };
              }
              return "thumbnail" === n.kind && a?.type === f.I5.THUMBNAIL
                  ? {
                        kind: "gallery",
                        message: t,
                        galleryItem: {
                            media: { ...a.media, contentType: (0, A.k3)(e) },
                            description: a.description,
                            spoiler: a.spoiler,
                        },
                    }
                  : "file" === n.kind && a?.type === f.I5.FILE
                    ? { kind: "file", message: t, file: { ...a, file: { ...a.file, contentType: (0, A.k3)(e) } } }
                    : void 0;
          })(a, t);
}
async function N(e) {
    let t = await (async function (e) {
        let t;
        if (!E(e)) return;
        let n = E(e) ? C(e, x.A.getMessage(e.channelId, e.messageId)) : void 0;
        if (
            null != n &&
            !(function (e) {
                let t = (function (e) {
                    switch (e.kind) {
                        case "attachment":
                            return e.attachment.url;
                        case "gallery":
                            return e.galleryItem.media.url;
                        case "file":
                            return e.file.file.url;
                    }
                })(e);
                try {
                    let e = (0, p.Dy)(new URL(t));
                    return null != e && e <= Date.now();
                } catch {
                    return !1;
                }
            })(n)
        )
            return n.message;
        let a = y.default.getCurrentUser()?.id,
            i = `${a}:${e.channelId}:${e.messageId}`,
            l = w.get(i);
        null == l && ((l = h.A.fetchMessage({ channelId: e.channelId, messageId: e.messageId })), w.set(i, l));
        try {
            t = await l;
        } finally {
            w.get(i) === l && w.delete(i);
        }
        if (y.default.getCurrentUser()?.id === a && E(e)) return t;
    })(e);
    return C(e, t);
}
function D(e, t) {
    return {
        kind: "artifact",
        url: (0, I.n)(t, e.channelId, e.messageId),
        channelId: e.channelId,
        messageId: e.messageId,
        createdAt: e.createdAt,
    };
}
var T = n(293466),
    S = n(28863),
    L = n(866665),
    M = n(33358),
    U = n(207133),
    _ = n(349878),
    R = n(378570),
    $ = n(110349),
    G = n(399224),
    O = n(225623),
    z = n(796873),
    V = n.n(z),
    H = n(408278),
    K = n(32880),
    P = n(624479),
    F = n(957565),
    Y = n(453771),
    q = n(433949),
    B = n(219087);
n(321073);
var J = n(731068),
    Z = n(242254),
    X = n(541041),
    W = n(294520),
    Q = n(383055),
    ee = n(652215),
    et = n(551343);
function en(e) {
    return "attachment" === e.kind ? (0, J.aG)(e.attachment) : "gallery" === e.kind ? e.galleryItem.media : e.file.file;
}
function ea(e) {
    return "attachment" === e.kind ? (0, J.Rr)(e.attachment, e.message) : (0, X.FX)(en(e), e.message);
}
function ei(e) {
    let t = e.item.originalItem,
        n = en(t),
        i = "VIDEO" === ea(t).type,
        l = n.proxyUrl ?? n.url;
    return (
        i && (l = (0, X.VZ)(l) ?? l),
        (0, a.jsxs)("div", {
            className: et.xn,
            children: [
                (0, Q.LL)({
                    ...e,
                    src: l,
                    original: n.url,
                    alt: ("gallery" === t.kind ? t.galleryItem.description : ea(t).alt) ?? t.filename,
                    contentType: i ? "image/webp" : n.contentType,
                    placeholder: n.placeholder,
                    placeholderVersion: n.placeholderVersion,
                    sourceMetadata: ea(t).sourceMetadata,
                }),
                i && (0, a.jsx)("div", { className: et.ZH, children: (0, a.jsx)(Z.A, { inactive: !0 }) }),
                i &&
                    null != t.durationSeconds &&
                    (0, a.jsx)("div", {
                        className: et.p0,
                        children: (0, a.jsx)(r.E, {
                            variant: "body-xs/medium",
                            children: `${Math.floor(t.durationSeconds / 60)}:${String(Math.floor(t.durationSeconds % 60)).padStart(2, "0")}`,
                        }),
                    }),
            ],
        })
    );
}
function el() {
    return (0, a.jsx)(r.E, {
        variant: "body-xs/normal",
        color: "text-feedback-critical",
        role: "alert",
        children: "This artifact is unavailable. Try opening its message.",
    });
}
function er(e) {
    let { artifact: t, resolved: l } = e,
        s = (0, B.A)(),
        {
            error: o,
            open: d,
            copyLink: c,
        } = (function (e) {
            let [t, n] = i.useState(!1);
            return {
                error: t,
                open: async function (t) {
                    try {
                        let a = await N(e);
                        if (null == a) return void n(!0);
                        let i = en(a).url;
                        if (t) {
                            let t = document.createElement("a");
                            ((t.href = i),
                                (t.download = e.filename),
                                (t.rel = "noopener noreferrer"),
                                (t.target = "_blank"),
                                t.click());
                        } else window.open(i, "_blank", "noopener,noreferrer");
                        n(!1);
                    } catch {
                        n(!0);
                    }
                },
                copyLink: async function () {
                    try {
                        let t = await N(e);
                        if (null == t) return void n(!0);
                        F.C(
                            en(t).url,
                            () => n(!1),
                            () => n(!0),
                        );
                    } catch {
                        n(!0);
                    }
                },
            };
        })(t),
        u = null == l ? void 0 : en(l).url;
    return (0, a.jsxs)("div", {
        ref: s,
        className: et.NJ,
        children: [
            (0, a.jsx)("img", {
                src: n(492313)(`./icon-file-${(0, Y.GD)(t.filename, t.contentType)}.svg`),
                className: et.Yg,
                alt: "",
            }),
            (0, a.jsxs)("div", {
                className: et.hh,
                children: [
                    (0, a.jsx)(S.Anchor, {
                        href: u,
                        onClick: (e) => {
                            (e.preventDefault(), d(!1));
                        },
                        children: (0, a.jsx)(q.A, {
                            variant: "body-sm/normal",
                            color: "text-default",
                            lineClamp: 1,
                            children: t.filename,
                        }),
                    }),
                    null != t.size &&
                        (0, a.jsx)(r.E, {
                            variant: "body-xs/normal",
                            color: "text-muted",
                            children: V().filesize(t.size),
                        }),
                    o && (0, a.jsx)(el, {}),
                ],
            }),
            (0, a.jsxs)("div", {
                className: et.gA,
                children: [
                    (0, a.jsx)(L.m, {
                        text: "Download",
                        children: (0, a.jsx)(H.K, {
                            icon: K.DownloadIcon,
                            size: "sm",
                            variant: "icon-only",
                            "aria-label": `Download ${t.filename}`,
                            onClick: () => d(!0),
                        }),
                    }),
                    (0, a.jsx)(L.m, {
                        text: "Copy link",
                        children: (0, a.jsx)(H.K, {
                            icon: P.CopyIcon,
                            size: "sm",
                            variant: "icon-only",
                            "aria-label": `Copy ${t.filename}`,
                            onClick: c,
                        }),
                    }),
                ],
            }),
        ],
    });
}
var es = n(256905);
function eo(e) {
    let { group: t, messageUrl: n } = e;
    return (0, a.jsxs)("div", {
        className: et.DD,
        children: [
            (0, a.jsx)(S.Anchor, {
                href: n,
                className: et.PN,
                "aria-label": "Jump to message",
                onClick: (e) => {
                    0 !== e.button ||
                        e.metaKey ||
                        e.ctrlKey ||
                        e.shiftKey ||
                        e.altKey ||
                        (e.preventDefault(), (0, R.ci)(t.channelId, t.messageId));
                },
                children: (0, a.jsx)("span", { "aria-hidden": "true" }),
            }),
            (0, a.jsx)($.A, {
                content: "" !== t.caption ? t.caption : "Attachments",
                channelId: t.channelId,
                lines: 3,
                variant: "body-xs/normal",
                color: "text-strong",
                interactive: !0,
                className: et.pG,
            }),
        ],
    });
}
function ed(e) {
    let { group: t, relativeTime: n } = e;
    return (0, a.jsx)("div", {
        className: et.qr,
        children: (0, a.jsx)(r.E, {
            variant: "body-xs/normal",
            color: "text-muted",
            children: (0, a.jsx)(L.m, {
                text: new Date(t.createdAt).toLocaleString(),
                children: (0, a.jsx)("time", {
                    dateTime: new Date(t.createdAt).toISOString(),
                    title: new Date(t.createdAt).toLocaleString(),
                    children: n,
                }),
            }),
        }),
    });
}
function ec(e) {
    let { group: t, channel: n, openMenu: i, mosaic: l, files: r, error: s, relativeTime: o, messageUrl: d } = e;
    return (0, a.jsxs)("div", {
        className: et.Nr,
        "data-cap-details-card": !0,
        children: [
            (0, a.jsx)(eo, { group: t, messageUrl: d }),
            l.length > 0 && (0, a.jsx)("div", { className: et.z7, children: (0, a.jsx)(_.A, { items: l }) }),
            r.length > 0 &&
                (0, a.jsx)("div", {
                    className: et.aq,
                    children: r.map((e) => {
                        let { artifact: t, resolved: n } = e;
                        return (0, a.jsx)(er, { artifact: t, resolved: n }, t.id);
                    }),
                }),
            s && (0, a.jsx)(el, {}),
            (0, a.jsx)(G.W, { url: D(t, n.guild_id).url, label: "Artifact actions", onClick: i }),
            (0, a.jsx)(ed, { group: t, relativeTime: o }),
        ],
    });
}
function eu(e) {
    var t;
    let { group: n, channel: l, onHeight: r } = e,
        s = i.useRef(null),
        [o, d] = i.useState(() => n.artifacts.map(() => void 0)),
        u = (0, c.rv)(D(n, l.guild_id).url),
        [m, h] = i.useState(!1),
        f = (0, O.A)({ timestamp: n.createdAt, abbreviated: !1 }),
        g = (0, M.P)(o.find((e) => null != e)?.message),
        p = (0, U.A)(l.id);
    (i.useEffect(() => {
        let e = !0;
        return (
            d(n.artifacts.map(() => void 0)),
            !(async function () {
                try {
                    let t = await Promise.all(n.artifacts.map(N));
                    e && d(t);
                } catch {
                    e && h(!0);
                }
            })(),
            () => {
                e = !1;
            }
        );
    }, [n, d, h]),
        (t = n.messageId),
        i.useLayoutEffect(() => {
            let e = s.current;
            if (null == e) return;
            let n = () => r(t, Math.ceil(e.getBoundingClientRect().height));
            n();
            let a = new ResizeObserver(n);
            return (a.observe(e), () => a.disconnect());
        }, [t, r, s]));
    let { mosaic: v, files: x } = (function (e, t, n) {
            let a = [],
                i = [];
            for (let [l, r] of e.artifacts.entries()) {
                let e = t[l];
                if (!(0, A.TM)(r)) {
                    i.push({ artifact: r, resolved: e });
                    continue;
                }
                if (null == e || "INVALID" === ea(e).type) continue;
                let s = en(e);
                a.push({
                    message: e.message,
                    item: {
                        uniqueId: r.id,
                        originalItem: { ...e, durationSeconds: r.durationSeconds, filename: r.filename },
                        type: "IMAGE",
                        downloadUrl: s.url,
                        width: s.width,
                        height: s.height,
                        spoiler: r.spoiler,
                        contentType: s.contentType,
                    },
                    autoPlayGif: !1,
                    canRemoveItem: !1,
                    canEditItem: !1,
                    onRemoveItem: ee.tEg,
                    onEditItem: ee.tEg,
                    gifFavoriteButton: ee.tEg,
                    getObscureReason: (e, t) => (0, W.tt)(s, t, r.spoiler, !0),
                    onClick: (e) => {
                        (e.preventDefault(), n(r));
                    },
                    renderImageComponent: ei,
                    renderVideoComponent: ee.tEg,
                    renderAudioComponent: ee.tEg,
                    renderPlaintextFilePreview: ee.tEg,
                    renderGenericFileComponent: ee.tEg,
                });
            }
            return { mosaic: a, files: i };
        })(n, o, function (e) {
            return (async function (e, t) {
                let {
                    group: n,
                    setResolved: a,
                    setError: i,
                    enabledContentHarmTypeFlags: l,
                    shouldHideMediaOptions: r,
                } = t;
                try {
                    let t = await Promise.all(n.artifacts.map(N)),
                        s = t.flatMap((e, t) =>
                            null == e || "INVALID" === ea(e).type ? [] : [{ artifact: n.artifacts[t], item: ea(e) }],
                        ),
                        o = s.findIndex((t) => t.artifact.id === e.id);
                    if (o < 0) return void i(!0);
                    ((0, es.R)({
                        items: s.map((e) => {
                            let { item: t } = e;
                            return t;
                        }),
                        startingIndex: o,
                        location: "Cap Artifacts",
                        enabledContentHarmTypeFlags: l,
                        shouldHideMediaOptions: r,
                    }),
                        a(t),
                        i(!1));
                } catch {
                    i(!0);
                }
            })(e, { group: n, setResolved: d, setError: h, enabledContentHarmTypeFlags: g, shouldHideMediaOptions: p });
        }),
        y = (0, I.n)(l.guild_id, n.channelId, n.messageId);
    return (0, a.jsx)("div", {
        ref: s,
        className: et.Os,
        role: "listitem",
        onContextMenu: u,
        onKeyDown: (e) => {
            (0, c.Rr)(e) && u?.(e);
        },
        children: (0, a.jsx)(ec, {
            group: n,
            channel: l,
            openMenu: u,
            mosaic: v,
            files: x,
            error: m,
            relativeTime: f,
            messageUrl: y,
        }),
    });
}
function em(e) {
    let { channel: t } = e,
        n = (0, l.bG)([T.A], () => T.A.getArtifactGroups(t.id), [t.id]),
        h = (0, l.bG)([o.A], () => o.A.getThreadDetails(t.id), [t.id]),
        [f, g] = i.useState(!1),
        [p] = i.useState(Date.now),
        v = n.map((e) => D(e, t.guild_id)),
        x = n.filter((e) => h?.dismissedUrls?.[(0, m.Jr)(D(e, t.guild_id).url)] == null),
        y = x.filter((e) => (0, d.H1)(D(e, t.guild_id), v, h, p)),
        I = x.filter((e) => f || !y.includes(e)).sort((e, t) => Number(y.includes(e)) - Number(y.includes(t))),
        [j, k] = i.useState({}),
        b = i.useCallback((e, t) => {
            k((n) => (n[e] === t ? n : { ...n, [e]: t }));
        }, []);
    return 0 === n.length
        ? (0, a.jsx)("div", {
              className: et.Ie,
              children: (0, a.jsx)(r.E, {
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children:
                      "Images, videos, and files from Cap appear here as messages arrive or you open the conversation.",
              }),
          })
        : (0, a.jsx)(c.df, {
              threadId: t.id,
              links: v,
              children: (0, a.jsxs)("div", {
                  className: et.MT,
                  children: [
                      y.length > 0 &&
                          (0, a.jsx)(u.Y, { label: `Earlier (${y.length})`, expanded: f, onToggle: () => g(!f) }),
                      (0, a.jsx)(s.OZ, {
                          className: et.p_,
                          sections: [I.length],
                          sectionHeight: 0,
                          rowHeight: (e, t) => j[I[t].messageId] ?? 300,
                          renderRow: (e) => {
                              let { row: n } = e,
                                  i = I[n];
                              return (0, a.jsx)(eu, { group: i, channel: t, onHeight: b }, i.messageId);
                          },
                          innerRole: "list",
                          innerAriaLabel: "Cap artifacts",
                      }),
                  ],
              }),
          });
}
