n.d(t, {
    Ez: () => tL,
    ks: () => tT,
    Ab: () => tw,
    _z: () => tj,
    GN: () => tk,
    OZ: () => tR,
    UK: () => tO,
    gL: () => tv,
    yR: () => tP,
    Dk: () => tM,
    LL: () => ty,
    bU: () => tS,
    _d: () => tb,
    $o: () => tN,
    P$: () => tI,
    Ir: () => tE,
});
var l,
    s = n(477900),
    a = n(582128),
    r = n(503698),
    i = n.n(r),
    o = n(435558),
    c = n.n(o),
    u = n(621466),
    d = n(855986),
    m = n(834730),
    h = n(265872),
    p = n(559106),
    f = n(43990),
    g = n(289873),
    C = n(939249),
    A = n(582394),
    x = n(306788),
    E = n(534514),
    j = n(789645),
    _ = n(95362),
    N = n(138399),
    v = n(334738),
    I = n(192308),
    y = n(267102),
    S = n(619517),
    b = n(256905),
    M = n(536763),
    T = n(218394);
class w extends a.PureComponent {
    static defaultProps = { shouldLink: !0, autoPlay: !1, animated: !1 };
    onMouseEnter = (e) => {
        let { src: t, width: n, height: l, onMouseEnter: s, handlePreloadImage: a } = this.props;
        (s?.(e), null != a) ? a() : (0, M.A)({ src: t, width: n, height: l, options: this.props });
    };
    modalContext = (0, I.TI)(this.props.appContext);
    onCloseImage = () => {
        (0, I.Oo)(b.K, this.modalContext);
    };
    onZoom = (e, t) => {
        let { zoomThumbnailPlaceholder: n, trigger: l } = t;
        e.preventDefault();
        let {
            alt: s,
            src: a,
            original: r,
            width: i,
            height: o,
            animated: c,
            srcIsAnimated: d,
            children: m,
            shouldHideMediaOptions: h = !1,
            sourceMetadata: p,
            analyticsSource: f,
            contentType: g,
            originalContentType: C,
        } = this.props;
        ((0, u.vq)(e.currentTarget) && e.currentTarget.blur(),
            (0, b.R)({
                onClose: this.onCloseImage,
                items: [
                    {
                        url: a,
                        width: i,
                        height: o,
                        type: "IMAGE",
                        alt: s,
                        contentType: g,
                        originalContentType: C,
                        zoomThumbnailPlaceholder: n,
                        animated: c,
                        srcIsAnimated: d,
                        children: m,
                        trigger: l,
                        sourceMetadata: p,
                        original: r ?? a,
                    },
                ],
                shouldHideMediaOptions: h,
                location: f ?? "LazyImageZoomable",
                contextKey: this.modalContext,
            }));
    };
    render() {
        let { appContext: e, isWindowFocused: t, ...n } = this.props;
        return (0, s.jsx)(S.A, { ...n, onZoom: this.onZoom, onMouseEnter: this.onMouseEnter, shouldAnimate: t });
    }
}
function L(e) {
    let t = (0, y.Us)(),
        n = (0, T.j)();
    return (0, s.jsx)(w, { ...e, isWindowFocused: n, appContext: t });
}
var k = n(9578),
    R = n(56562),
    D = n(475743),
    O = n(905394),
    P = n(692051),
    U = n(915089),
    F = n(611371),
    B = n(453771),
    H = n(153440);
class V extends a.PureComponent {
    render() {
        let {
            src: e,
            fileSize: t,
            fileName: n,
            className: l,
            playable: a,
            volume: r,
            renderLinkComponent: i,
            onVolumeChange: o,
            onVolumeShow: c,
            onVolumeHide: u,
            autoMute: d,
            onMute: m,
            mimeType: h,
            onPlay: p,
        } = this.props;
        return (0, s.jsx)(H.Ay, {
            src: e,
            fileName: n,
            fileSize: (0, B.Hb)(t),
            fileSizeBytes: t,
            type: H.Ay.Types.AUDIO,
            className: l,
            playable: a,
            volume: r,
            onMute: m,
            autoMute: d,
            onVolumeChange: o,
            onVolumeShow: c,
            onVolumeHide: u,
            renderLinkComponent: i,
            mimeType: h,
            onPlay: p,
        });
    }
}
var G = n(248643),
    z = n(292442),
    K = n(866665),
    W = n(408278),
    Y = n(900797),
    q = n(847374),
    Q = n(305866),
    Z = n(873200),
    $ = n(387758),
    J = n(858899),
    X = n(165862),
    ee = n(477782),
    et = n(32880),
    en = n(365199),
    el = n(28863),
    es = n(26430),
    ea = n(234103),
    er = n(268218),
    ei = n(639169),
    eo = n(980045),
    ec = n(255438),
    eu = n(723702),
    ed = n(417964),
    em = n(792996);
let eh = "utf-8";
var ep = n(540168),
    ef = n(97770),
    eg = n(564218),
    eC = n(810917);
let eA = (0, er.Fe)({
    createPromise: () => Promise.all([n.e(645304), n.e(759743), n.e(622114), n.e(636550)]).then(n.bind(n, 60711)),
    webpackId: 60711,
    name: "PlaintextFileMarkdownPreview",
    renderLoader: () => (0, s.jsx)(g.y, { className: eC.u1 }),
});
function ex(e) {
    let { text: t, language: n, wordWrap: l } = e;
    return (0, s.jsx)(ep.d, { text: t, language: n, className: i()(eC.Xb, { [eC.Zw]: l }) });
}
function eE(e) {
    let { expanded: t, setExpanded: n, numLines: l, isWholeFile: a } = e,
        r = em.intl.formatToPlainString(a ? em.t.Go5Vvs : em.t.yJcYan, { lines: l }),
        i = `${t ? em.intl.string(em.t.iTcuma) : em.intl.string(em.t.dcl9MQ)} (${r})`;
    return (0, s.jsx)("div", {
        className: eC.py,
        children: (0, s.jsx)(K.m, {
            text: i,
            children: (0, s.jsx)(W.K, {
                icon: t ? Y.ChevronSmallUpIcon : q.ChevronSmallDownIcon,
                size: "md",
                variant: "secondary",
                onClick: () => n?.(!t),
                "aria-label": i,
            }),
        }),
    });
}
function ej(e) {
    let { fileName: t, fileSize: n } = e,
        l = `${t} (${(0, ec.up)(n)})`;
    return (0, s.jsxs)("div", {
        className: eC.VI,
        children: [
            (0, s.jsx)("div", {
                className: eC.VW,
                children: (0, s.jsx)(K.m, {
                    text: l,
                    children: (0, s.jsx)(m.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        className: eC.Md,
                        children: t,
                    }),
                }),
            }),
            (0, s.jsx)(m.E, { variant: "body-xs/normal", color: "text-subtle", children: (0, ec.up)(n) }),
        ],
    });
}
function e_(e) {
    let { language: t, setLanguage: n, align: l } = e,
        r = a.useRef(null);
    return (0, s.jsx)(h.Y, {
        targetElementRef: r,
        position: "left",
        align: l,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, s.jsx)(Q.l, {
                "aria-label": em.intl.string(em.t.utm4qs),
                children: (0, s.jsx)("div", {
                    className: eC.md,
                    children: (0, s.jsxs)(Z.iS, {
                        selectionMode: "single",
                        onSelectionChange: (e) => {
                            (n(e), l());
                        },
                        options: Array.from(eo.No).map((e) => ({ value: e, label: e, id: e })),
                        value: t,
                        children: [
                            (0, s.jsx)(Z.a3, { placeholder: em.intl.string(em.t.GofftW) }),
                            (0, s.jsx)(Z.X2, {}),
                        ],
                    }),
                }),
            });
        },
        children: (e) =>
            (0, s.jsx)(K.m, {
                ariaHidden: !0,
                text: em.intl.string(em.t.utm4qs),
                children: (0, s.jsx)(C.D, {
                    ...e,
                    className: eC.Qw,
                    "aria-label": em.intl.string(em.t.utm4qs),
                    children: (0, s.jsx)($.AngleBracketsIcon, { size: "sm", color: "currentColor", ref: r }),
                }),
            }),
    });
}
function eN(e) {
    let { wordWrap: t, setWordWrap: n, language: l, renderMarkdown: r, setRenderMarkdown: i, url: o, fileName: c } = e,
        u = a.useRef(null),
        d = a.useRef(null),
        m = a.useCallback(async () => {
            try {
                let e,
                    t,
                    n = await fetch(o);
                if (!n.ok) throw Error(`Download failed: ${n.status}`);
                let l = await n.blob();
                await (0, eg.H)(
                    l,
                    ((e = c.trim()),
                    (t = (0, ef.A)(c)),
                    "" === t || /^\.+$/.test(t)
                        ? "download"
                        : t.startsWith(".") && !e.startsWith(".")
                          ? `download${t}`
                          : t),
                );
            } catch {
                (0, J.P0)({ text: em.intl.string(em.t.yEF0U5), variant: "critical" });
            }
        }, [o, c]);
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(h.Y, {
                targetElementRef: u,
                position: "top",
                align: "left",
                renderPopout: (e) => {
                    let { closePopout: a } = e;
                    return (0, s.jsx)(X.W, {
                        "data-menu-migrated": !0,
                        navId: "plaintext-preview-overflow-menu",
                        onClose: a,
                        onSelect: () => {},
                        "aria-label": em.intl.string(em.t.PdRCRg),
                        children: (0, s.jsxs)(ee.rX, {
                            children: [
                                (0, s.jsx)(ee.Dr, {
                                    id: "download",
                                    label: em.intl.string(em.t["1WjMbC"]),
                                    icon: et.DownloadIcon,
                                    action: () => {
                                        (eu.isPlatformEmbedded ? m() : d.current?.click(), a());
                                    },
                                }),
                                (0, s.jsx)(ee.sL, {
                                    id: "word-wrap",
                                    label: em.intl.string(em.t.AMKNT1),
                                    checked: t,
                                    action: () => n(!t),
                                }),
                                ei.WI.has(l)
                                    ? (0, s.jsx)(ee.sL, {
                                          id: "render-markdown",
                                          label: em.intl.string(em.t.zstmkn),
                                          checked: r,
                                          action: () => i(!r),
                                      })
                                    : null,
                            ],
                        }),
                    });
                },
                children: (e) =>
                    (0, s.jsx)(K.m, {
                        ariaHidden: !0,
                        text: em.intl.string(em.t["UKOtz+"]),
                        children: (0, s.jsx)(C.D, {
                            ...e,
                            className: eC.IQ,
                            "aria-label": em.intl.string(em.t["UKOtz+"]),
                            children: (0, s.jsx)(en.MoreHorizontalIcon, { ref: u, size: "sm", color: "currentColor" }),
                        }),
                    }),
            }),
            (0, s.jsx)(el.Anchor, {
                ref: d,
                href: o,
                download: c,
                className: eC.op,
                children: (0, s.jsx)(et.DownloadIcon, { size: "sm", color: "currentColor" }),
            }),
        ],
    });
}
function ev(e) {
    return (0, s.jsx)(K.m, {
        ariaHidden: !0,
        text: em.intl.string(em.t["0PQYk3"]),
        children: (0, s.jsx)(C.D, {
            className: eC.R1,
            "aria-label": em.intl.string(em.t["0PQYk3"]),
            onClick: () => {
                (0, I.qf)((t) => (0, s.jsx)(ey, { ...e, ...t }));
            },
            children: (0, s.jsx)(es.MaximizeIcon, { size: "sm", color: "currentColor" }),
        }),
    });
}
function eI(e) {
    let {
            url: t,
            fileName: n,
            fileSize: l,
            fileContents: a,
            expanded: r,
            setExpanded: o,
            language: c,
            setLanguage: u,
            wordWrap: d,
            setWordWrap: m,
            renderMarkdown: h,
            setRenderMarkdown: p,
            bytesLeft: f,
            className: C,
        } = e,
        A = a?.split("\n"),
        x = A?.length ?? 0,
        E = r ? 100 : 6,
        j = 0 === f,
        N = h && ei.WI.has(c),
        v = "";
    (j && r && x > E ? (v = "\n...") : j || (v = "..."),
        "" !== v &&
            (j
                ? (v += " " + em.intl.formatToPlainString(em.t.DQnFp2, { lines: x - E }))
                : (v += " " + em.intl.formatToPlainString(em.t["1+gGcK"], { formattedBytes: (0, ec.up)(f) }))));
    let I = A?.slice(0, E).join("\n") ?? "",
        y = r || E < x;
    return (0, s.jsxs)("div", {
        className: i()(C, eC.kL),
        children: [
            (0, s.jsx)(_.Ip, {
                className: i()(eC.FS, { [eC.KQ]: !r && !N }),
                style: { "--custom-plaintext-preview-collapsed-lines": 6 },
                children:
                    null == a
                        ? (0, s.jsx)(g.y, { className: eC.u1 })
                        : N
                          ? (0, s.jsx)(eA, { text: I, notice: v.trim() })
                          : (0, s.jsx)(ex, { text: I + v, language: c, wordWrap: d }),
            }),
            (0, s.jsxs)("div", {
                className: eC.qr,
                role: "group",
                "aria-label": em.intl.string(em.t.TlXA8e),
                children: [
                    y ? (0, s.jsx)(eE, { expanded: r, setExpanded: o, numLines: x, isWholeFile: j }) : null,
                    (0, s.jsx)(ej, { fileName: n, fileSize: l }),
                    (0, s.jsx)("div", { className: eC.Kb }),
                    (0, s.jsx)(e_, { language: c, setLanguage: u, align: "top" }),
                    null != a
                        ? (0, s.jsx)(ev, {
                              url: t,
                              fileName: n,
                              fileSize: l,
                              language: c,
                              wordWrap: d,
                              renderMarkdown: h,
                              fileContents: a,
                              bytesLeft: f,
                          })
                        : null,
                    (0, s.jsx)(eN, {
                        wordWrap: d,
                        setWordWrap: m,
                        language: c,
                        renderMarkdown: h,
                        setRenderMarkdown: p,
                        url: t,
                        fileName: n,
                    }),
                ],
            }),
        ],
    });
}
function ey(e) {
    let {
            url: t,
            fileName: n,
            fileSize: l,
            transitionState: r,
            language: i,
            wordWrap: o,
            renderMarkdown: c,
            fileContents: d,
            bytesLeft: h,
            onClose: p,
        } = e,
        [f, C] = a.useState(i),
        [A, x] = a.useState(o),
        [E, j] = a.useState(c),
        N = a.useRef(null),
        v = E && ei.WI.has(f),
        I = h > 0 ? `... ${em.intl.formatToPlainString(em.t["1+gGcK"], { formattedBytes: (0, ec.up)(h) })}` : "";
    return (
        a.useEffect(() => {
            function e(e) {
                if ((e.metaKey || e.ctrlKey) && "a" === e.key && null != N.current) {
                    let t = document.activeElement;
                    if ((0, u.vq)(t, HTMLInputElement) || (0, u.vq)(t, HTMLTextAreaElement)) return;
                    e.preventDefault();
                    let n = window.getSelection();
                    if (null != n) {
                        let e = document.createRange();
                        (e.selectNodeContents(N.current), n.removeAllRanges(), n.addRange(e));
                    }
                }
            }
            return (document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e));
        }, []),
        (0, s.jsx)(ea.d, {
            transitionState: r,
            "aria-label": em.intl.string(em.t["qxQjc+"]),
            size: "xxl",
            onClose: p,
            children: (0, s.jsxs)("div", {
                className: eC.jE,
                children: [
                    (0, s.jsx)(_.Ip, {
                        className: eC.ot,
                        children:
                            null == d
                                ? (0, s.jsx)(g.y, { className: eC.u1 })
                                : (0, s.jsx)("div", {
                                      ref: N,
                                      children: v
                                          ? (0, s.jsx)(
                                                z.tH,
                                                {
                                                    fallback: (0, s.jsx)(ex, {
                                                        text: d + I,
                                                        language: "",
                                                        wordWrap: A,
                                                    }),
                                                    children: (0, s.jsx)(eA, { text: d, notice: I }),
                                                },
                                                t,
                                            )
                                          : (0, s.jsx)(ex, { text: d + I, language: f, wordWrap: A }),
                                  }),
                    }),
                    (0, s.jsx)("div", {
                        role: "group",
                        "aria-label": em.intl.string(em.t.TlXA8e),
                        children: (0, s.jsxs)(m.E, {
                            color: "text-default",
                            className: eC.Hx,
                            variant: "body-sm/normal",
                            children: [
                                (0, s.jsx)(ej, { fileName: n, fileSize: l }),
                                (0, s.jsx)("div", { className: eC.Kb }),
                                (0, s.jsx)(e_, { language: f, setLanguage: C, align: "bottom" }),
                                (0, s.jsx)(eN, {
                                    wordWrap: A,
                                    setWordWrap: x,
                                    language: f,
                                    renderMarkdown: E,
                                    setRenderMarkdown: j,
                                    url: t,
                                    fileName: n,
                                }),
                            ],
                        }),
                    }),
                ],
            }),
        })
    );
}
let eS = a.memo(
    function (e) {
        let { url: t, fileName: n, fileSize: l, contentType: r, className: o, onClick: c, onContextMenu: u } = e,
            [d, m] = a.useState(n.split(".").slice(-1)[0]),
            [h, p] = a.useState(!1),
            [f, g] = a.useState(!0),
            [C, A] = a.useState(!0),
            {
                fileContents: x,
                bytesLeft: E,
                hadError: j,
            } = (function (e, t) {
                let [n, l] = a.useState(!1),
                    [s, r] = a.useState(null),
                    [i, o] = a.useState(1);
                return (
                    a.useEffect(() => {
                        !(async function () {
                            try {
                                let n = await fetch(e, { headers: { Range: "bytes=0-50000", Accept: "text/plain" } }),
                                    s = (function (e) {
                                        let t = e?.split("charset=").slice(-1)[0] ?? eh;
                                        try {
                                            return new TextDecoder(t);
                                        } catch (n) {
                                            if (e?.startsWith("text") || t.toLowerCase().includes("utf"))
                                                return new TextDecoder(eh);
                                            throw n;
                                        }
                                    })(t).decode(await n.arrayBuffer()),
                                    a = n.headers.get("content-range") ?? "0",
                                    i = n.headers.get("content-length") ?? "1",
                                    c = parseInt(a.split("/")[1]),
                                    u = Number.isNaN(c) ? 0 : c - parseInt(i),
                                    d = 0 === u ? s : s.slice(0, -1);
                                (r((0, ed.sJ)(d)), o(u), l(!1));
                            } catch (e) {
                                (o(0), l(!0));
                            }
                        })();
                    }, [e, t]),
                    { fileContents: s, bytesLeft: i, hadError: n }
                );
            })(t, r),
            _ = (0, s.jsx)(O.A, { url: t, fileName: n, fileSize: l, onClick: c, onContextMenu: u, className: o });
        return j
            ? _
            : (0, s.jsx)(
                  z.tH,
                  {
                      fallback: _,
                      children: (0, s.jsx)(eI, {
                          url: t,
                          fileName: n,
                          fileSize: l,
                          fileContents: x,
                          bytesLeft: E,
                          expanded: h,
                          setExpanded: p,
                          language: d,
                          setLanguage: m,
                          wordWrap: f,
                          setWordWrap: g,
                          renderMarkdown: C,
                          setRenderMarkdown: A,
                          className: i()(eC.mr, o),
                      }),
                  },
                  t,
              );
    },
    (e, t) => e.url === t.url && e.className === t.className,
);
var eb = n(863922),
    eM = n(391820),
    eT = n(534890),
    ew = n(442433),
    eL = n(640708),
    ek = n(941971),
    eR = n(707539),
    eD = n(576705),
    eO = n(217366),
    eP = n(340833),
    eU = n(913642),
    eF = n(661191),
    eB = n(780061);
n(321073);
var eH = n(97808),
    eV = n(778712),
    eG = n(707606),
    ez = n(403362),
    eK = n(439511);
let eW = (0, eG.A)(function (e) {
        let { member: t, empty: n, guildId: l } = e;
        return n || null == t
            ? (0, s.jsx)("div", { className: eK.pO })
            : (0, s.jsx)("div", {
                  className: eK.pO,
                  children: (0, s.jsx)(eH.eu, {
                      src: t.getAvatarURL(l, 16),
                      "aria-label": t.username,
                      size: eV._3.SIZE_16,
                      className: eK.pO,
                  }),
              });
    }),
    eY = function (e) {
        let { partySize: t, members: n, minAvatarsShown: l = 1, maxAvatarsShown: a = 2, guildId: r } = e,
            { totalSize: i, knownSize: o } = t;
        if (i < l) return null;
        let u = c()(n)
                .filter(ez.Vq)
                .take(a)
                .map((e) => (0, s.jsx)(eW, { member: e, guildId: r }, e.id))
                .value(),
            d = i - o;
        for (let e = 0; e < d && u.length < a; e++)
            u.push((0, s.jsx)(eW, { empty: !0, guildId: r }, `empty-member-${e}`));
        let m = Math.max(Math.min(i - u.length, 99), 0);
        if (1 === m) {
            let e = n[a];
            u.push((0, s.jsx)(eW, { member: e, guildId: r }, e.id));
        }
        return (0, s.jsx)("div", {
            className: eK.iE,
            children: (0, s.jsxs)("div", {
                className: eK.S3,
                children: [u, m > 1 ? (0, s.jsxs)("div", { className: eK.Hi, children: ["+", m] }) : null],
            }),
        });
    };
var eq = n(303727),
    eQ = n(681939);
function eZ() {
    return (0, s.jsxs)("div", {
        className: eQ.kL,
        children: [
            (0, s.jsxs)("div", {
                className: eQ.zc,
                children: [
                    (0, s.jsx)("div", {
                        className: eQ.Kk,
                        children: (0, s.jsx)(x.TopicsIcon, {
                            size: "custom",
                            color: "currentColor",
                            className: eQ.l1,
                            width: 28,
                            height: 28,
                        }),
                    }),
                    (0, s.jsx)(eq.A, { className: eQ.uf }),
                ],
            }),
            (0, s.jsx)(E.D, {
                className: eQ.wx,
                variant: "heading-xl/semibold",
                children: em.intl.string(em.t.yJHJei),
            }),
            (0, s.jsx)(m.E, {
                className: eQ.Qq,
                color: "text-default",
                variant: "body-md/normal",
                children: em.intl.string(em.t.p2dIh6),
            }),
        ],
    });
}
var e$ = n(652215),
    eJ = n(670455),
    eX = n(750557);
function e0(e) {
    let { summary: t, channel: l, members: r, guildId: i, unread: o, onClick: c } = e,
        [u, h] = a.useState(!1),
        p = (0, eR.aK)(eF.default.extractTimestamp(t.startId)),
        f = (0, d.bG)([eM.A], () => eM.A.summaryFeedback(t));
    function g(e, n) {
        (e.stopPropagation(), (0, eB.A)({ summary: t, channel: l, rating: n }));
    }
    let A = eD.A.can(e$.xBc.MANAGE_MESSAGES, l);
    return (0, s.jsxs)(C.D, {
        className: eX.kL,
        onClick: c,
        onContextMenu: function (e) {
            A &&
                (0, ew.L3)(e, async () => {
                    let { default: e } = await n.e(443921).then(n.bind(n, 304232));
                    return (n) => (0, s.jsx)(e, { ...n, summary: t });
                });
        },
        onMouseEnter: () => h(!0),
        onMouseLeave: () => h(!1),
        children: [
            (0, s.jsx)(ek.A, { hovered: u, unread: o, className: eX.dM }),
            (0, s.jsx)("div", {
                className: eX.uV,
                children: (0, s.jsxs)("div", {
                    className: eX.Hw,
                    children: [
                        (0, s.jsx)(m.E, {
                            className: eX.vE,
                            color: "interactive-text-default",
                            variant: "body-xs/normal",
                            children: p,
                        }),
                        (0, s.jsx)(eL.A, { height: 4, width: 4, "aria-hidden": "true", className: eX.Om }),
                        (0, s.jsx)(eT.ChatIcon, { size: "xxs", color: "currentColor", className: eX.Kk }),
                        (0, s.jsx)(m.E, {
                            className: eX.U9,
                            color: "interactive-text-default",
                            variant: "body-xs/normal",
                            children: t.count,
                        }),
                        r.length > 0 &&
                            (0, s.jsxs)(s.Fragment, {
                                children: [
                                    (0, s.jsx)(eL.A, { height: 4, width: 4, "aria-hidden": "true", className: eX.Om }),
                                    (0, s.jsx)(eY, {
                                        partySize: { knownSize: r.length, totalSize: r.length },
                                        maxAvatarsShown: 3,
                                        members: r,
                                        guildId: i,
                                    }),
                                ],
                            }),
                    ],
                }),
            }),
            u &&
                null == f &&
                (0, s.jsxs)("div", {
                    className: eX.p_,
                    children: [
                        (0, s.jsx)(C.D, {
                            onClick: (e) => g(e, eJ.P0.GOOD),
                            children: (0, s.jsx)(eU.A, { className: eX.O1, width: 12, height: 12 }),
                        }),
                        (0, s.jsx)(C.D, {
                            onClick: (e) => g(e, eJ.P0.BAD),
                            children: (0, s.jsx)(eP.A, { className: eX.O1, width: 12, height: 12 }),
                        }),
                    ],
                }),
            (0, s.jsx)(m.E, { color: "text-strong", variant: "body-sm/semibold", className: eX.DD, children: t.topic }),
            (0, s.jsx)(m.E, {
                color: "text-default",
                variant: "body-sm/normal",
                className: eX.VA,
                children: t.summShort,
            }),
        ],
    });
}
function e1(e) {
    let { summaries: t, summariesMembers: n, channel: l, selectTopic: r, setOpen: i } = e,
        o = (0, d.bG)([eO.Ay], () => eO.Ay.getOldestUnreadMessageId(l.id)),
        c = a.useCallback(
            (e) => {
                (r(e), i(!1));
            },
            [r, i],
        );
    return t.length < 1
        ? (0, s.jsx)(eZ, {})
        : (0, s.jsx)(s.Fragment, {
              children: t.map((e, t) => {
                  let a = n[t] ?? [];
                  return (0, s.jsx)(
                      e0,
                      {
                          summary: e,
                          channel: l,
                          members: a,
                          guildId: l.guild_id,
                          unread: null != o && eF.default.compare(e.endId, o) > 0,
                          onClick: () => c(t),
                      },
                      t,
                  );
              }),
          });
}
var e3 = n(253932),
    e4 = n(113494),
    e2 = n(782134),
    e6 = n(775602),
    e5 = n(73153),
    e7 = n(713021),
    e9 = n(527388),
    e8 = n(20504),
    te = n(188567),
    tt = n(927813),
    tn = n(824744),
    tl = n(408822),
    ts = n(518950),
    ta = n(672245);
let tr = a.lazy(() => n.e(594436).then(n.bind(n, 660207)));
function ti(e) {
    let { played: t, duration: n, currentTime: l } = e,
        a = null == n ? "--:--" : t ? (0, H.rB)(Math.ceil(n - l)) : (0, H.rB)(Math.ceil(n));
    return (0, s.jsx)(m.E, { variant: "body-sm/normal", className: ta.p0, tabularNumbers: !0, children: a });
}
let to = a.memo(function (e) {
    let t,
        {
            src: n,
            volume: l = 1,
            onVolumeChange: r,
            onMute: o,
            waveform: c,
            durationSecs: u,
            onVolumeShow: h,
            onVolumeHide: p,
            onPlay: f,
            onPause: g,
            onError: A,
            playbackCacheKey: x,
        } = e,
        E = a.useRef(null),
        j = a.useMemo(() => (null != x ? e7.Ay.getPlaybackPosition(x) : 0), [x]),
        _ = (0, d.bG)([e7.Ay], () => e7.Ay.getPlaybackRate(e7.k0.VOICE_MESSAGE)),
        [N, v] = a.useState(j > 0),
        [I, y] = a.useState(j),
        [S, b] = a.useState(u),
        [M, T] = a.useState(!1),
        [w, L] = a.useState(!1),
        [k, R] = a.useState(!1),
        [D, O] = a.useState(!1),
        [P, U] = a.useState("none"),
        [F, B] = a.useState(() => ("function" == typeof l ? l() : l)),
        H = a.useRef(void 0),
        V = a.useCallback(() => {
            (L((e) => !e), O(!0));
        }, []),
        G = a.useCallback(() => {
            U("metadata");
        }, []),
        z = a.useCallback((e) => {
            let t = e.currentTarget.duration;
            isNaN(t) || b(t);
        }, []),
        K = a.useCallback(
            (e) => {
                null != u &&
                    null != x &&
                    e5.h.dispatch({ type: "MEDIA_PLAYBACK_POSITION_UPDATE", cacheKey: x, position: e, duration: u });
            },
            [x, u],
        ),
        W = a.useCallback(() => {
            (L(!1),
                null == H.current &&
                    (H.current = setTimeout(() => {
                        (v(!1), O(!1), (H.current = void 0));
                    }, 500)));
        }, []),
        Y = a.useCallback(() => {
            k || (K(0), W());
        }, [W, k, K]),
        q = a.useCallback((e) => {
            let t = E.current;
            null != t && (y(e), (t.currentTime = e), v(!0));
        }, []),
        Q = a.useCallback(() => {
            let e = E.current;
            if (null == e) return;
            let t = e.error;
            A?.(t);
        }, [A]),
        Z = a.useCallback(
            (e) => {
                let t = (0, tn.w)(e, 1);
                (T(0 === t), B(t), r?.(t));
            },
            [r],
        ),
        $ = a.useCallback(() => {
            (T(!M), o?.(!M));
        }, [M, o]),
        J = a.useCallback(() => {
            R(!0);
        }, []),
        X = a.useCallback(() => {
            (R(!1), I === S && W(), K(I));
        }, [I, S, W, K]),
        ee = a.useCallback(
            (e) => {
                let t = E.current;
                null == S || null == t || (q(e * S), clearTimeout(H.current), (H.current = void 0));
            },
            [S, q],
        );
    a.useEffect(() => {
        !N && w && v(!0);
    }, [w, N]);
    let et = a.useRef(null),
        en = { played: D, currentTime: I, onPause: g, onPlay: f },
        el = a.useRef(en);
    (a.useEffect(() => {
        el.current = en;
    }),
        a.useEffect(() => {
            j > 0 && q(j);
        }, [j, q]),
        a.useEffect(() => {
            let e;
            return (
                w &&
                    !k &&
                    (e = setInterval(() => {
                        K(E.current?.currentTime ?? 0);
                    }, tt.A.Millis.SECOND)),
                () => {
                    null != e && clearInterval(e);
                }
            );
        }, [w, k, K]),
        a.useEffect(() => {
            let { played: e, currentTime: t, onPause: n, onPlay: l } = el.current;
            if (e || w)
                if (w) ((et.current = performance.now()), l?.(!1, t, (E.current?.duration ?? 0) * tt.A.Millis.SECOND));
                else {
                    let e = performance.now(),
                        l = et.current;
                    (n?.(t, null != l ? (e - l) / 1e3 : 0), K(t), (et.current = null));
                }
        }, [w, n, S, K]),
        a.useEffect(() => {
            let e;
            return (
                !(function t() {
                    let n = E.current;
                    null == n || (y(n.currentTime), w && (e = requestAnimationFrame(t)));
                })(),
                () => {
                    null != e && cancelAnimationFrame(e);
                }
            );
        }, [E, w, y]),
        a.useEffect(() => {
            if (w)
                return (
                    te._.dispatch(e$.jej.VOICE_MESSAGE_PLAYBACK_STARTED, { src: n }),
                    te._.subscribe(e$.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e),
                    () => {
                        te._.unsubscribe(e$.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e);
                    }
                );
            function e(e) {
                let { src: t } = e;
                n !== t && L(!1);
            }
        }, [n, w, L]));
    let es = w ? e4.PauseIcon : e2.PlayIcon,
        ea = w ? em.intl.string(em.t["3XohGn"]) : em.intl.string(em.t.AlHqHT),
        er = em.intl.formatToPlainString(em.t.LgCPMt, { playbackRate: _ }),
        ei = `${_.toString().replace(/^0/, "")}X`;
    t =
        "Safari" === platform.name
            ? (0, s.jsx)(a.Suspense, {
                  children: (0, s.jsx)(tr, {
                      ref: E,
                      className: ta.Zn,
                      src: n,
                      preload: P,
                      playing: w && !k,
                      onEnded: Y,
                      onLoadedMetadata: z,
                      onError: Q,
                      muted: M,
                      volume: F,
                      playbackRate: _,
                  }),
              })
            : (0, s.jsx)(e9.A, {
                  ref: E,
                  className: ta.Zn,
                  controls: !1,
                  preload: P,
                  onEnded: Y,
                  onLoadedMetadata: z,
                  onError: Q,
                  muted: M,
                  volume: F,
                  playbackRate: _,
                  playing: w && !k,
                  children: (0, s.jsx)("source", { src: n }),
              });
    let eo = (0, d.bG)([e6.Ay], () => e6.Ay.useReducedMotion);
    return (0, s.jsxs)("div", {
        className: i()(ta.kL, { [ta.he]: w }),
        onMouseEnter: G,
        role: "region",
        "aria-label": em.intl.string(em.t.c8U6xd),
        children: [
            (0, s.jsx)("div", {
                className: ta.Kl,
                children: (0, s.jsx)("div", { className: i()(ta.fq, { [ta.VN]: eo }) }),
            }),
            (0, s.jsx)(C.D, {
                className: ta.k0,
                onClick: V,
                "aria-label": ea,
                children: (0, s.jsx)(es, { className: ta.uZ, color: "currentColor", size: "sm" }),
            }),
            (0, s.jsx)(tl.A, {
                className: ta.ou,
                waveform: c,
                currentTime: I,
                duration: S ?? 1,
                playing: w,
                played: N,
                onDrag: ee,
                onDragStart: J,
                onDragEnd: X,
            }),
            (0, s.jsx)(ti, { played: N, currentTime: I, duration: S }),
            (0, s.jsx)(C.D, {
                className: ta.LJ,
                onClick: () => {
                    var e, t;
                    let n;
                    return (
                        (n = (ts.CA.indexOf(_) + 1) % ts.CA.length),
                        void ((e = ts.CA[n]),
                        (t = e7.k0.VOICE_MESSAGE),
                        e5.h.dispatch({ type: "MEDIA_PLAYBACK_RATE_UPDATE", rate: e, playbackType: t }))
                    );
                },
                "aria-label": er,
                children: (0, s.jsx)(m.E, { variant: "body-xs/semibold", className: ta.Sn, children: ei }),
            }),
            (0, s.jsx)(e8.A, {
                className: ta.bk,
                iconClassName: ta._j,
                iconColor: "currentColor",
                sliderWrapperClassName: ta.MQ,
                muted: M,
                value: (0, tn.M)(F, 1),
                minValue: 0,
                maxValue: 1,
                currentWindow: window,
                onValueChange: Z,
                onToggleMute: $,
                onVolumeShow: h,
                onVolumeHide: p,
            }),
            t,
        ],
    });
});
var tc = n(287809),
    tu = n(147925),
    td = n(129230),
    tm = n(587481),
    th = n(838541),
    tp = n(521732),
    tf = n(650583),
    tg = n(959760);
function tC(e) {
    return (t) => {
        (e?.(t), (0, tm.ls)(t));
    };
}
function tA(e) {
    return (t) => {
        (e?.(t), (0, tm.y5)(t));
    };
}
function tx(e) {
    let { altText: t, altButtonRef: n } = e;
    return (0, s.jsxs)("div", {
        role: "dialog",
        "aria-label": em.intl.string(em.t.fSiQ3A),
        className: tg.ob,
        tabIndex: -1,
        onKeyDown: (e) => {
            e.key === tf.N$.Escape && setTimeout(() => n.current?.focus(), 0);
        },
        children: [
            (0, s.jsx)(m.E, {
                variant: "body-xs/semibold",
                color: "none",
                tag: "span",
                className: tg.k_,
                children: em.intl.string(em.t.fSiQ3A),
            }),
            (0, s.jsx)(m.E, { variant: "body-md/normal", color: "none", tag: "span", className: tg.a7, children: t }),
        ],
    });
}
function tE(e) {
    let { alt: t, disableAltTextDisplay: n = !1, hiddenSpoilers: l = !1 } = e;
    return !n && e3._z.getSetting() && null != t && "" !== t && !l;
}
function tj(e) {
    let {
            alt: t,
            controlsVisible: n = !0,
            disableAltTextDisplay: l = !1,
            hiddenSpoilers: r = !1,
            reducedSizeAltTextButton: o = !1,
        } = e,
        [c, u] = a.useState(!1),
        d = a.useRef(null);
    return (n || c) && null != t && tE({ alt: t, disableAltTextDisplay: l, hiddenSpoilers: r })
        ? (0, s.jsx)("div", {
              className: tg.NO,
              children: (0, s.jsx)(h.Y, {
                  targetElementRef: d,
                  animation: h.Y.Animation.FADE,
                  renderPopout: () => (0, s.jsx)(tx, { altText: t, altButtonRef: d }),
                  children: (e) =>
                      (0, s.jsx)(p.vN, {
                          offset: 4,
                          children: (0, s.jsx)("button", {
                              ...e,
                              type: "button",
                              ref: d,
                              "aria-label": em.intl.string(em.t.fSiQ3A),
                              onMouseEnter: () => u(!0),
                              onMouseLeave: () => u(!1),
                              className: i()(tg.DV, { [tg.yZ]: !0, [tg.I5]: o }),
                              children: em.intl.string(em.t.jCV1Tz),
                          }),
                      }),
              }),
          })
        : null;
}
function t_(e) {
    let {
            onVolumeChange: t,
            onMute: n,
            volume: l,
            autoMute: r,
            alt: i,
            renderAdjacentContent: o,
            renderOverlayContent: c,
            disableAltTextDisplay: u = !1,
            hiddenSpoilers: d,
            mosaicStyleAlt: h,
            mediaLayoutType: p,
            reducedSizeAltTextButton: f,
            ...g
        } = e,
        C = tC(t),
        A = tA(n);
    ((l = null == l ? tm.v1 : l), (r = null == r ? tm.uj : r));
    let [x, E] = a.useState(!0),
        j = p === th.d.MOSAIC || !0 === h,
        _ = x && !u && e3._z.getSetting() && null != i && "" !== i && !0 !== d;
    return (0, s.jsxs)(a.Fragment, {
        children: [
            (0, s.jsx)(G.A, {
                ...g,
                alt: i,
                autoMute: r,
                mediaLayoutType: p,
                onControlsHide: () => E(!1),
                onControlsShow: () => E(!0),
                onMute: A,
                onVolumeChange: C,
                renderLinkComponent: tS,
                renderOverlayContent: c,
                volume: l,
            }),
            null != o && o(),
            j &&
                (0, s.jsx)(tj, {
                    alt: i,
                    controlsVisible: x,
                    disableAltTextDisplay: u,
                    hiddenSpoilers: d,
                    reducedSizeAltTextButton: f,
                }),
            !j &&
                _ &&
                (0, s.jsx)(m.E, {
                    variant: "body-xs/medium",
                    color: "text-muted",
                    tag: "span",
                    className: tg.R5,
                    children: i,
                }),
        ],
    });
}
function tN(e) {
    return (0, s.jsx)(t_, { ...e });
}
function tv(e) {
    let {
            onVolumeChange: t,
            volume: n,
            onMute: l,
            onVolumeShow: r,
            onVolumeHide: i,
            renderAdjacentContent: o,
            ...c
        } = e,
        u = tC(t),
        d = tA(l);
    return (
        (n = null == n ? tm.v1 : n),
        (0, s.jsxs)(a.Fragment, {
            children: [
                (0, s.jsx)(V, {
                    ...c,
                    onVolumeChange: u,
                    onMute: d,
                    onVolumeShow: r,
                    onVolumeHide: i,
                    volume: n,
                    autoMute: function () {
                        return !1;
                    },
                    renderLinkComponent: tS,
                }),
                null != o && o(),
            ],
        })
    );
}
function tI(e) {
    let { onVolumeChange: t, volume: n, onMute: l, ...a } = e,
        r = tC(t),
        i = tA(l);
    return ((n = null == n ? tm.v1 : n), (0, s.jsx)(to, { ...a, onVolumeChange: r, onMute: i, volume: n }));
}
function ty(e) {
    let {
            alt: t,
            hiddenSpoilers: n,
            renderAdjacentContent: l,
            containerClassName: r,
            imageContainerClassName: o,
            disableAltTextDisplay: c = !1,
            reducedSizeAltTextButton: u = !1,
            mediaLayoutType: d,
            imageContainerStyle: f,
            mosaicStyleAlt: g,
        } = e,
        C = d === th.d.MOSAIC || !0 === g,
        A = !c && e3._z.getSetting() && null != t && "" !== t && !0 !== n,
        x = a.createRef();
    return (0, s.jsxs)("div", {
        className: i()(tg.fo, r),
        children: [
            (0, s.jsxs)("div", {
                className: i()(tg.ZS, o),
                style: f,
                children: [(0, s.jsx)(L, { ...e }), null != l && l()],
            }),
            C &&
                A &&
                (0, s.jsx)("div", {
                    className: tg.Y1,
                    children: (0, s.jsx)(h.Y, {
                        targetElementRef: x,
                        animation: h.Y.Animation.FADE,
                        renderPopout: () => (0, s.jsx)(tx, { altText: t, altButtonRef: x }),
                        children: (e) =>
                            (0, s.jsx)(p.vN, {
                                offset: 4,
                                children: (0, s.jsx)("button", {
                                    ...e,
                                    type: "button",
                                    ref: x,
                                    "aria-label": em.intl.string(em.t.fSiQ3A),
                                    className: i()(tg.DV, { [tg.I5]: u }),
                                    children: em.intl.string(em.t.jCV1Tz),
                                }),
                            }),
                    }),
                }),
            !C &&
                A &&
                (0, s.jsx)(m.E, {
                    variant: "body-xs/medium",
                    color: "text-muted",
                    tag: "span",
                    className: tg.R5,
                    children: t,
                }),
        ],
    });
}
function tS(e) {
    return (0, s.jsx)(k.A, { ...e });
}
function tb(e) {
    let { renderAdjacentContent: t, ...n } = e;
    return (0, s.jsxs)(a.Fragment, { children: [(0, s.jsx)(eS, { ...n }), null != t && t()] });
}
function tM(e) {
    return (0, s.jsx)(O.A, { ...e });
}
var tT = (((l = {})[(l.OLD_MESSAGES = 0)] = "OLD_MESSAGES"), (l[(l.REPLY = 1)] = "REPLY"), l);
let tw = (e) => {
    let { type: t = 0, onClick: n, className: l } = e;
    function a(e) {
        (e.stopPropagation(), n?.());
    }
    return (0, s.jsx)(P.Y.Consumer, {
        children: (e) =>
            e.disableInteractions
                ? null
                : (0, s.jsxs)("div", {
                      onClick: a,
                      className: i()(tg.Sg, l),
                      children: [
                          (0, s.jsx)("div", {
                              className: tg.$I,
                              children: (function (e) {
                                  switch (e) {
                                      case 0:
                                          return em.intl.string(em.t["4EvBbw"]);
                                      case 1:
                                          return em.intl.string(em.t["1J6Xq7"]);
                                      default:
                                          return (0, ez.xb)(e);
                                  }
                              })(t),
                          }),
                          null != n
                              ? (0, s.jsx)(p.vN, {
                                    offset: -2,
                                    children: (0, s.jsx)(f.$, {
                                        variant: "primary",
                                        size: "sm",
                                        text: (function (e) {
                                            switch (e) {
                                                case 0:
                                                    return em.intl.string(em.t.gpoQsB);
                                                case 1:
                                                    return em.intl.string(em.t.k3RM8z);
                                                default:
                                                    return (0, ez.xb)(e);
                                            }
                                        })(t),
                                        onClick: a,
                                    }),
                                })
                              : (0, s.jsx)(g.y, {
                                    type: g.y.Type.PULSING_ELLIPSIS,
                                    className: tg.u1,
                                    itemClassName: tg.$N,
                                }),
                      ],
                  }),
    });
};
function tL(e) {
    let { onClick: t, loading: n, className: l } = e;
    return (0, s.jsx)(P.Y.Consumer, {
        children: (e) =>
            e.disableInteractions
                ? null
                : (0, s.jsxs)(C.D, {
                      className: i()(tg._5, l),
                      onClick: t,
                      focusProps: { offset: { top: 4, right: 4, bottom: 12, left: 4 } },
                      children: [
                          (0, s.jsx)("div", { className: tg.$I, children: em.intl.string(em.t["1zUvlw"]) }),
                          n
                              ? (0, s.jsx)(g.y, {
                                    type: g.y.Type.PULSING_ELLIPSIS,
                                    className: tg.u1,
                                    itemClassName: tg.$N,
                                })
                              : (0, s.jsx)("div", {
                                    className: i()(tg.hQ, tg.d3),
                                    children: em.intl.string(em.t.TdQXA8),
                                }),
                      ],
                  }),
    });
}
function tk(e) {
    let { content: t, channelId: n } = e,
        [l] = a.useState(() => (0, U.Ld)("NewMessagesBarJumpToNewMessages_")),
        r = a.useCallback(() => {
            let e = eO.Ay.ackMessageId(n);
            null != e
                ? N.A.jumpToMessage({ channelId: n, messageId: e, offset: 1, context: "Mark As Read" })
                : N.A.jumpToMessage({
                      channelId: n,
                      messageId: eF.default.castChannelIdAsMessageId(n),
                      offset: 1,
                      context: "Mark As Read",
                  });
        }, [n]),
        o = a.useCallback(() => {
            (0, v.I_)(n, {
                section: e$.JJy.NEW_MESSAGES_BANNER,
                object: e$.ZSU.MARK_CHANNEL_AS_READ_BUTTON,
                objectType: e$.btD.ACK_MANUAL,
            });
        }, [n]),
        { disableInteractions: c } = a.useContext(P.Y);
    return c
        ? null
        : (0, s.jsxs)("div", {
              className: i()(tg.eb, { [tg.y7]: c }),
              children: [
                  (0, s.jsx)(p.vN, {
                      offset: 4,
                      children: (0, s.jsx)("button", {
                          type: "button",
                          className: tg.$I,
                          onClick: r,
                          "aria-label": em.intl.string(em.t.z0Mkp3),
                          "aria-describedby": l,
                          children: (0, s.jsx)("span", { id: l, className: tg.Ln, children: t }),
                      }),
                  }),
                  (0, s.jsx)("div", {
                      className: tg._o,
                      children: (0, s.jsx)(p.vN, {
                          offset: 4,
                          children: (0, s.jsxs)("button", {
                              type: "button",
                              onClick: o,
                              className: tg.hQ,
                              children: [
                                  (0, s.jsx)("span", { className: tg.vE, children: em.intl.string(em.t.e6RscS) }),
                                  (0, s.jsx)(A.ChatCheckIcon, { size: "md", color: "currentColor", className: tg.t3 }),
                              ],
                          }),
                      }),
                  }),
              ],
          });
}
function tR(e) {
    let { channel: t, content: n, scrollManager: l } = e,
        { disableInteractions: r } = a.useContext(P.Y),
        [o, h] = a.useState(null),
        p = a.useRef(null),
        [f, g] = a.useState(null),
        I = a.useRef(null),
        y = (0, d.yK)([eM.A], () => eM.A.summaries(t.id) ?? [], [t]),
        S = (0, D.Ay)(y);
    a.useEffect(() => {
        c().isEqual(S, y) ||
            td.default.track(e$.HAw.SUMMARIES_TOPICS_PILL_VIEWED, {
                num_summaries: y.length,
                message_counts: y.map((e) => e.count),
                start_message_ids: y.map((e) => e.startId),
                end_message_ids: y.map((e) => e.endId),
                num_participants: y.map((e) => e.people.length),
                guild_id: t.guild_id,
                channel_id: t.id,
                channel_type: t.type,
            });
    }, [y, S, t.guild_id, t.id, t.type]);
    let b = (0, d.bG)(
            [tc.default],
            () => y?.map((e) => e.people?.map((e) => tc.default.getUser(e) ?? null).filter(ez.Vq)) ?? [],
            [y],
            tD,
        ),
        M = (0, d.bG)([eM.A], () => eM.A.visibleSummaryIndex()) ?? -1,
        T = y?.[M]?.topic;
    null == T && null == o && y?.length >= 1 && (T = y[0]?.topic);
    let w = a.useMemo(
            () =>
                c().debounce((e) => {
                    h(e?.id ?? null);
                }, 64),
            [h],
        ),
        L = a.useMemo(
            () =>
                c().throttle(
                    () => {
                        (0, eb.C6)(null);
                    },
                    1200,
                    { trailing: !1 },
                ),
            [],
        ),
        k = a.useCallback(
            (e) => {
                (L(), w(e));
            },
            [w, L],
        ),
        [O, U] = a.useState(!1),
        B = a.useCallback(() => {
            (td.default.track(e$.HAw.SUMMARIES_TOPICS_PILL_TOGGLED, {
                topics_dropdown_open: !O,
                num_summaries: y.length,
                message_counts: y.map((e) => e.count),
                start_message_ids: y.map((e) => e.startId),
                end_message_ids: y.map((e) => e.endId),
                num_participants: y.map((e) => e.people.length),
                guild_id: t.guild_id,
                channel_id: t.id,
                channel_type: t.type,
            }),
                U(!O));
        }, [O, y, U, t]),
        H = a.useCallback(
            function (e) {
                let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tp.eh.PILL_DROPDOWN,
                    s = y[e];
                null != s &&
                    ((0, eb.sK)(t.id, s.id),
                    (0, eb.C6)(t.id, s.id),
                    l.removeAutomaticAnchorCallback(k),
                    l.addScrollCompleteCallback(function e() {
                        (l.removeScrollCompleteCallback(e),
                            setTimeout(() => {
                                l.addAutomaticAnchorCallback(k, !1);
                            }, 100));
                    }),
                    td.default.track(e$.HAw.SUMMARIES_TOPIC_CLICKED, {
                        source: n,
                        message_id: s.startId,
                        guild_id: t.guild_id,
                        channel_id: t.id,
                        channel_type: t.type,
                    }),
                    N.A.jumpToMessage({
                        channelId: t.id,
                        messageId: s.startId,
                        flash: !0,
                        offset: 0,
                        jumpType: R.vx.ANIMATED,
                        context: "Summary Jump",
                    }));
            },
            [y, t, k, l],
        ),
        V = a.useCallback((e) => {
            U(e);
            let t = I.current?.scrollTop;
            null != t && g(t);
        }, []);
    a.useEffect(() => {
        null != f && O && I.current?.scrollTo({ top: f });
    }, [f, O]);
    let G = a.useCallback(
        (e) => {
            ((0, u.vq)(e.target) && p.current?.contains(e.target)) ||
                (O &&
                    td.default.track(e$.HAw.SUMMARIES_TOPICS_PILL_TOGGLED, {
                        topics_dropdown_open: !1,
                        num_summaries: y.length,
                        message_counts: y.map((e) => e.count),
                        start_message_ids: y.map((e) => e.startId),
                        end_message_ids: y.map((e) => e.endId),
                        num_participants: y.map((e) => e.people.length),
                        guild_id: t.guild_id,
                        channel_id: t.id,
                        channel_type: t.type,
                    }),
                V(!1));
        },
        [O, y, t, V],
    );
    (a.useEffect(
        () => (
            l.addAutomaticAnchorCallback(k),
            () => {
                l.removeAutomaticAnchorCallback(k);
            }
        ),
        [l, k],
    ),
        a.useEffect(() => {
            (0, eb.$T)(t.id);
        }, [t.id]),
        a.useEffect(
            () => (
                document.addEventListener("mousedown", G),
                () => {
                    document.removeEventListener("mousedown", G);
                }
            ),
            [G],
        ));
    let z = a.useMemo(
            () => (0, s.jsx)(e1, { channel: t, summaries: y, summariesMembers: b, selectTopic: H, setOpen: V }),
            [y, b, H, V, t],
        ),
        K = a.useCallback(() => {
            let e = eO.Ay.ackMessageId(t.id);
            null != e
                ? N.A.jumpToMessage({ channelId: t.id, messageId: e, offset: 1, context: "Mark As Read" })
                : N.A.jumpToMessage({
                      channelId: t.id,
                      messageId: eF.default.castChannelIdAsMessageId(t.id),
                      offset: 1,
                      context: "Mark As Read",
                  });
        }, [t.id]),
        W = a.useCallback(() => {
            (0, v.I_)(t.id, {
                section: e$.JJy.NEW_TOPICS_BAR,
                object: e$.ZSU.MARK_CHANNEL_AS_READ_BUTTON,
                objectType: e$.btD.ACK_MANUAL,
            });
        }, [t.id]),
        Y = em.intl.string(em.t["38qwgO"]);
    return (
        y.length > 0 && (Y = "" === T || null == T ? em.intl.string(em.t.DwnFuG) : T),
        r
            ? null
            : (0, s.jsxs)("div", {
                  ref: p,
                  className: i()(tg.dw, tg.jh),
                  children: [
                      (0, s.jsx)("div", {
                          className: tg.qm,
                          children: (0, s.jsx)(C.D, {
                              className: tg.TQ,
                              "aria-label": em.intl.string(em.t.RT3MPz),
                              onClick: B,
                              children: (0, s.jsxs)("div", {
                                  className: i()({ [tg.hN]: !O, [tg.Ap]: O }),
                                  children: [
                                      (0, s.jsx)(x.TopicsIcon, { size: "xs", color: "currentColor", className: tg.Vd }),
                                      (0, s.jsx)(m.E, {
                                          variant: "body-sm/medium",
                                          className: i()(tg.$U, tg.lc),
                                          children: Y,
                                      }),
                                      (0, s.jsx)(tu.A, {
                                          width: 16,
                                          height: 16,
                                          direction: tu.A.Directions.DOWN,
                                          className: tg.HB,
                                      }),
                                  ],
                              }),
                          }),
                      }),
                      (0, s.jsx)(C.D, { onClick: K, className: tg.ij, children: n }),
                      (0, s.jsxs)(C.D, {
                          onClick: W,
                          className: i()(tg.hQ, tg.NX),
                          children: [
                              (0, s.jsx)("div", { className: tg.$U, children: em.intl.string(em.t.e6RscS) }),
                              (0, s.jsx)(A.ChatCheckIcon, { size: "md", color: "currentColor", className: tg.t3 }),
                          ],
                      }),
                      O &&
                          (0, s.jsxs)("div", {
                              className: tg.A1,
                              children: [
                                  (0, s.jsxs)("div", {
                                      className: tg.ke,
                                      children: [
                                          (0, s.jsxs)("div", {
                                              className: tg.Ne,
                                              children: [
                                                  (0, s.jsx)(x.TopicsIcon, {
                                                      size: "custom",
                                                      color: "currentColor",
                                                      className: tg.vl,
                                                      width: 18,
                                                      height: 20,
                                                  }),
                                                  (0, s.jsx)(E.D, {
                                                      variant: "heading-sm/semibold",
                                                      color: "text-strong",
                                                      lineClamp: 1,
                                                      children: em.intl.string(em.t.q21fUr),
                                                  }),
                                                  (0, s.jsx)(F.A, { className: tg.Zx }),
                                              ],
                                          }),
                                          (0, s.jsx)(C.D, {
                                              "aria-label": em.intl.string(em.t.cpT0Cq),
                                              onClick: B,
                                              className: tg.oX,
                                              children: (0, s.jsx)(j.XSmallIcon, { size: "md", color: "currentColor" }),
                                          }),
                                      ],
                                  }),
                                  (0, s.jsx)(_.Ip, { ref: I, className: tg.Pe, fade: !0, children: z }),
                              ],
                          }),
                  ],
              })
    );
}
function tD(e, t) {
    return (
        null != t &&
        e.length === t.length &&
        !e.some((e, n) => {
            var l;
            return null == (l = t[n]) || e.length !== l.length || !!e.some((e, t) => l[t] !== e);
        })
    );
}
function tO(e) {
    let { channel: t, scrollManager: n } = e,
        { disableInteractions: l } = a.useContext(P.Y),
        [r, o] = a.useState(null),
        h = a.useRef(null),
        [p, f] = a.useState(null),
        g = a.useRef(null),
        A = (0, d.yK)([eM.A], () => eM.A.summaries(t.id) ?? [], [t]),
        v = (0, D.Ay)(A);
    a.useEffect(() => {
        c().isEqual(v, A) ||
            td.default.track(e$.HAw.SUMMARIES_TOPICS_PILL_VIEWED, {
                num_summaries: A.length,
                message_counts: A.map((e) => e.count),
                start_message_ids: A.map((e) => e.startId),
                end_message_ids: A.map((e) => e.endId),
                num_participants: A.map((e) => e.people.length),
                guild_id: t.guild_id,
                channel_id: t.id,
                channel_type: t.type,
            });
    }, [A, v, t.guild_id, t.id, t.type]);
    let I = (0, d.bG)(
            [tc.default],
            () => A?.map((e) => e.people?.map((e) => tc.default.getUser(e) ?? null).filter(ez.Vq)) ?? [],
            [A],
            tD,
        ),
        y = (0, d.bG)([eM.A], () => eM.A.visibleSummaryIndex()) ?? -1,
        S = A?.[y]?.topic;
    null == S && null == r && A?.length >= 1 && (S = A[0]?.topic);
    let b = a.useMemo(() => c().get(A, y - 1), [y, A]),
        M = a.useMemo(() => c().get(A, y + 1), [y, A]),
        T = a.useMemo(
            () =>
                c().debounce((e) => {
                    o(e?.id ?? null);
                }, 64),
            [o],
        ),
        w = a.useMemo(
            () =>
                c().throttle(
                    () => {
                        (0, eb.C6)(null);
                    },
                    1200,
                    { trailing: !1 },
                ),
            [],
        ),
        L = a.useCallback(
            (e) => {
                (w(), T(e));
            },
            [T, w],
        ),
        [k, O] = a.useState(!1),
        U = a.useCallback(() => {
            (td.default.track(e$.HAw.SUMMARIES_TOPICS_PILL_TOGGLED, {
                topics_dropdown_open: !k,
                num_summaries: A.length,
                message_counts: A.map((e) => e.count),
                start_message_ids: A.map((e) => e.startId),
                end_message_ids: A.map((e) => e.endId),
                num_participants: A.map((e) => e.people.length),
                guild_id: t.guild_id,
                channel_id: t.id,
                channel_type: t.type,
            }),
                O(!k));
        }, [k, A, O, t]),
        B = a.useCallback(
            function (e) {
                let l = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tp.eh.PILL_DROPDOWN,
                    s = A[e];
                null != s &&
                    ((0, eb.sK)(t.id, s.id),
                    (0, eb.C6)(t.id, s.id),
                    n.removeAutomaticAnchorCallback(L),
                    n.addScrollCompleteCallback(function e() {
                        (n.removeScrollCompleteCallback(e),
                            setTimeout(() => {
                                n.addAutomaticAnchorCallback(L, !1);
                            }, 100));
                    }),
                    td.default.track(e$.HAw.SUMMARIES_TOPIC_CLICKED, {
                        source: l,
                        message_id: s.startId,
                        guild_id: t.guild_id,
                        channel_id: t.id,
                        channel_type: t.type,
                    }),
                    N.A.jumpToMessage({
                        channelId: t.id,
                        messageId: s.startId,
                        flash: !0,
                        offset: 0,
                        jumpType: R.vx.ANIMATED,
                        context: "Summary Jump",
                    }));
            },
            [A, t, L, n],
        ),
        H = a.useCallback(() => {
            B(y - 1, tp.eh.PILL_NEXT_ARROW);
        }, [B, y]),
        V = a.useCallback(() => {
            B(y + 1, tp.eh.PILL_PREVIOUS_ARROW);
        }, [y, B]),
        G = a.useCallback((e) => {
            O(e);
            let t = g.current?.scrollTop;
            null != t && f(t);
        }, []);
    a.useEffect(() => {
        null != p && k && g.current?.scrollTo({ top: p });
    }, [p, k]);
    let z = a.useCallback(
        (e) => {
            ((0, u.vq)(e.target) && h.current?.contains(e.target)) ||
                (k &&
                    td.default.track(e$.HAw.SUMMARIES_TOPICS_PILL_TOGGLED, {
                        topics_dropdown_open: !1,
                        num_summaries: A.length,
                        message_counts: A.map((e) => e.count),
                        start_message_ids: A.map((e) => e.startId),
                        end_message_ids: A.map((e) => e.endId),
                        num_participants: A.map((e) => e.people.length),
                        guild_id: t.guild_id,
                        channel_id: t.id,
                        channel_type: t.type,
                    }),
                G(!1));
        },
        [k, A, t, G],
    );
    (a.useEffect(
        () => (
            n.addAutomaticAnchorCallback(L),
            () => {
                n.removeAutomaticAnchorCallback(L);
            }
        ),
        [n, L],
    ),
        a.useEffect(() => {
            (0, eb.$T)(t.id);
        }, [t.id]),
        a.useEffect(
            () => (
                document.addEventListener("mousedown", z),
                () => {
                    document.removeEventListener("mousedown", z);
                }
            ),
            [z],
        ));
    let K = a.useMemo(
        () => (0, s.jsx)(e1, { channel: t, summaries: A, summariesMembers: I, selectTopic: B, setOpen: G }),
        [A, I, B, G, t],
    );
    if (!(0, d.bG)([eM.A], () => eM.A.shouldShowTopicsBar())) return null;
    let W = em.intl.string(em.t["38qwgO"]);
    return (
        A.length > 0 && (W = "" === S || null == S ? em.intl.string(em.t.DwnFuG) : S),
        l
            ? null
            : (0, s.jsxs)("div", {
                  ref: h,
                  className: i()(tg.$T, tg.jh),
                  children: [
                      (0, s.jsxs)("div", {
                          className: tg.sE,
                          children: [
                              (0, s.jsx)(C.D, {
                                  className: tg.LP,
                                  "aria-label": em.intl.string(em.t.RT3MPz),
                                  onClick: U,
                                  children: (0, s.jsxs)("div", {
                                      className: i()({ [tg.Nv]: !k, [tg.An]: k }),
                                      children: [
                                          (0, s.jsx)(x.TopicsIcon, {
                                              size: "xs",
                                              color: "currentColor",
                                              className: tg.Np,
                                          }),
                                          (0, s.jsx)(m.E, { className: tg.r1, variant: "body-sm/medium", children: W }),
                                          (0, s.jsx)(tu.A, {
                                              width: 16,
                                              height: 16,
                                              direction: tu.A.Directions.DOWN,
                                              className: tg._l,
                                          }),
                                      ],
                                  }),
                              }),
                              (0, s.jsxs)("div", {
                                  className: tg.Yk,
                                  children: [
                                      (0, s.jsx)(C.D, {
                                          "aria-label": em.intl.string(em.t["4huCnC"]),
                                          onClick: V,
                                          className: i()(tg.ZM, tg.vz, { [tg.jf]: null == M }),
                                          children: (0, s.jsx)(tu.A, {
                                              width: 16,
                                              height: 16,
                                              direction: tu.A.Directions.UP,
                                          }),
                                      }),
                                      (0, s.jsx)(C.D, {
                                          "aria-label": em.intl.string(em.t["58KOoF"]),
                                          onClick: H,
                                          className: i()(tg.ZM, tg.mt, { [tg.jf]: null == b }),
                                          children: (0, s.jsx)(tu.A, {
                                              width: 16,
                                              height: 16,
                                              direction: tu.A.Directions.DOWN,
                                          }),
                                      }),
                                  ],
                              }),
                          ],
                      }),
                      k &&
                          (0, s.jsxs)("div", {
                              className: tg.A1,
                              children: [
                                  (0, s.jsxs)("div", {
                                      className: tg.ke,
                                      children: [
                                          (0, s.jsxs)("div", {
                                              className: tg.Ne,
                                              children: [
                                                  (0, s.jsx)(x.TopicsIcon, {
                                                      size: "custom",
                                                      color: "currentColor",
                                                      className: tg.vl,
                                                      width: 18,
                                                      height: 20,
                                                  }),
                                                  (0, s.jsx)(E.D, {
                                                      variant: "heading-sm/semibold",
                                                      color: "text-strong",
                                                      lineClamp: 1,
                                                      children: em.intl.string(em.t.q21fUr),
                                                  }),
                                                  (0, s.jsx)(F.A, { className: tg.Zx }),
                                              ],
                                          }),
                                          (0, s.jsx)(C.D, {
                                              "aria-label": em.intl.string(em.t.cpT0Cq),
                                              onClick: U,
                                              className: tg.oX,
                                              children: (0, s.jsx)(j.XSmallIcon, { size: "md", color: "currentColor" }),
                                          }),
                                      ],
                                  }),
                                  (0, s.jsx)(_.Ip, { ref: g, className: tg.Pe, fade: !0, children: K }),
                              ],
                          }),
                  ],
              })
    );
}
function tP(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
    return (0, s.jsxs)("div", {
        className: tg.YL,
        children: [
            (0, s.jsx)(m.E, {
                color: "none",
                variant: "body-sm/semibold",
                lineClamp: 1,
                className: tg.Ld,
                children: e,
            }),
            t &&
                (0, s.jsx)(m.E, {
                    className: tg.$o,
                    color: "text-muted",
                    variant: "body-sm/normal",
                    children: em.intl.string(em.t["515vjG"]),
                }),
        ],
    });
}
