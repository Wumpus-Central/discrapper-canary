n.d(t, {
    Ez: () => tk,
    ks: () => tw,
    Ab: () => tL,
    _z: () => t_,
    GN: () => tR,
    OZ: () => tD,
    UK: () => tP,
    gL: () => tI,
    yR: () => tU,
    Dk: () => tT,
    LL: () => tS,
    bU: () => tb,
    _d: () => tM,
    $o: () => tN,
    P$: () => ty,
    Ir: () => tj,
});
var l,
    s = n(477900),
    a = n(582128),
    i = n(503698),
    r = n.n(i),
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
    x = n(582394),
    A = n(306788),
    E = n(534514),
    j = n(789645),
    _ = n(95362),
    v = n(138399),
    N = n(334738),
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
            original: i,
            width: r,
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
                        width: r,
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
                        original: i ?? a,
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
    H = n(892414),
    V = n(453771),
    B = n(153440);
class G extends a.PureComponent {
    static contextType = H.nK;
    render() {
        let {
            src: e,
            fileSize: t,
            fileName: n,
            className: l,
            playable: a,
            volume: i,
            renderLinkComponent: r,
            onVolumeChange: o,
            onVolumeShow: c,
            onVolumeHide: u,
            autoMute: d,
            onMute: m,
            mimeType: h,
            onPlay: p,
        } = this.props;
        return (0, s.jsx)(B.Ay, {
            width: this.context?.width,
            src: e,
            fileName: n,
            fileSize: (0, V.Hb)(t),
            fileSizeBytes: t,
            type: B.Ay.Types.AUDIO,
            className: l,
            playable: a,
            volume: i,
            onMute: m,
            autoMute: d,
            onVolumeChange: o,
            onVolumeShow: c,
            onVolumeHide: u,
            renderLinkComponent: r,
            mimeType: h,
            onPlay: p,
        });
    }
}
var z = n(248643),
    K = n(292442),
    W = n(866665),
    Y = n(408278),
    q = n(900797),
    Q = n(847374),
    Z = n(305866),
    $ = n(873200),
    J = n(387758),
    X = n(858899),
    ee = n(165862),
    et = n(477782),
    en = n(32880),
    el = n(365199),
    es = n(28863),
    ea = n(26430),
    ei = n(234103),
    er = n(268218),
    eo = n(639169),
    ec = n(768947),
    eu = n(255438),
    ed = n(723702),
    em = n(417964),
    eh = n(792996);
let ep = "utf-8";
var ef = n(540168),
    eg = n(97770),
    eC = n(564218),
    ex = n(810917);
let eA = (0, er.Fe)({
    createPromise: () => Promise.all([n.e(645304), n.e(759743), n.e(622114), n.e(636550)]).then(n.bind(n, 60711)),
    webpackId: 60711,
    name: "PlaintextFileMarkdownPreview",
    renderLoader: () => (0, s.jsx)(g.y, { className: ex.u1 }),
});
function eE(e) {
    let { text: t, language: n, wordWrap: l } = e;
    return (0, s.jsx)(ef.d, { text: t, language: n, className: r()(ex.Xb, { [ex.Zw]: l }) });
}
function ej(e) {
    let { expanded: t, setExpanded: n, numLines: l, isWholeFile: a } = e,
        i = eh.intl.formatToPlainString(a ? eh.t.Go5Vvs : eh.t.yJcYan, { lines: l }),
        r = `${t ? eh.intl.string(eh.t.iTcuma) : eh.intl.string(eh.t.dcl9MQ)} (${i})`;
    return (0, s.jsx)("div", {
        className: ex.py,
        children: (0, s.jsx)(W.m, {
            text: r,
            children: (0, s.jsx)(Y.K, {
                icon: t ? q.ChevronSmallUpIcon : Q.ChevronSmallDownIcon,
                size: "md",
                variant: "secondary",
                onClick: () => n?.(!t),
                "aria-label": r,
            }),
        }),
    });
}
function e_(e) {
    let { fileName: t, fileSize: n } = e,
        l = `${t} (${(0, eu.up)(n)})`;
    return (0, s.jsxs)("div", {
        className: ex.VI,
        children: [
            (0, s.jsx)("div", {
                className: ex.VW,
                children: (0, s.jsx)(W.m, {
                    text: l,
                    children: (0, s.jsx)(m.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        className: ex.Md,
                        children: t,
                    }),
                }),
            }),
            (0, s.jsx)(m.E, { variant: "body-xs/normal", color: "text-subtle", children: (0, eu.up)(n) }),
        ],
    });
}
function ev(e) {
    let { language: t, setLanguage: n, align: l } = e,
        i = a.useRef(null);
    return (0, s.jsx)(h.Y, {
        targetElementRef: i,
        position: "left",
        align: l,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, s.jsx)(Z.l, {
                "aria-label": eh.intl.string(eh.t.utm4qs),
                children: (0, s.jsx)("div", {
                    className: ex.md,
                    children: (0, s.jsxs)($.iS, {
                        selectionMode: "single",
                        onSelectionChange: (e) => {
                            (n(e), l());
                        },
                        options: Array.from(ec.No).map((e) => ({ value: e, label: e, id: e })),
                        value: t,
                        children: [
                            (0, s.jsx)($.a3, { placeholder: eh.intl.string(eh.t.GofftW) }),
                            (0, s.jsx)($.X2, {}),
                        ],
                    }),
                }),
            });
        },
        children: (e) =>
            (0, s.jsx)(W.m, {
                ariaHidden: !0,
                text: eh.intl.string(eh.t.utm4qs),
                children: (0, s.jsx)(C.D, {
                    ...e,
                    className: ex.Qw,
                    "aria-label": eh.intl.string(eh.t.utm4qs),
                    children: (0, s.jsx)(J.AngleBracketsIcon, { size: "sm", color: "currentColor", ref: i }),
                }),
            }),
    });
}
function eN(e) {
    let { wordWrap: t, setWordWrap: n, language: l, renderMarkdown: i, setRenderMarkdown: r, url: o, fileName: c } = e,
        u = a.useRef(null),
        d = a.useRef(null),
        m = a.useCallback(async () => {
            try {
                let e,
                    t,
                    n = await fetch(o);
                if (!n.ok) throw Error(`Download failed: ${n.status}`);
                let l = await n.blob();
                await (0, eC.H)(
                    l,
                    ((e = c.trim()),
                    (t = (0, eg.A)(c)),
                    "" === t || /^\.+$/.test(t)
                        ? "download"
                        : t.startsWith(".") && !e.startsWith(".")
                          ? `download${t}`
                          : t),
                );
            } catch {
                (0, X.P0)({ text: eh.intl.string(eh.t.yEF0U5), variant: "critical" });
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
                    return (0, s.jsx)(ee.W, {
                        "data-menu-migrated": !0,
                        navId: "plaintext-preview-overflow-menu",
                        onClose: a,
                        onSelect: () => {},
                        "aria-label": eh.intl.string(eh.t.PdRCRg),
                        children: (0, s.jsxs)(et.rX, {
                            children: [
                                (0, s.jsx)(et.Dr, {
                                    id: "download",
                                    label: eh.intl.string(eh.t["1WjMbC"]),
                                    icon: en.DownloadIcon,
                                    action: () => {
                                        (ed.isPlatformEmbedded ? m() : d.current?.click(), a());
                                    },
                                }),
                                (0, s.jsx)(et.sL, {
                                    id: "word-wrap",
                                    label: eh.intl.string(eh.t.AMKNT1),
                                    checked: t,
                                    action: () => n(!t),
                                }),
                                eo.WI.has(l)
                                    ? (0, s.jsx)(et.sL, {
                                          id: "render-markdown",
                                          label: eh.intl.string(eh.t.zstmkn),
                                          checked: i,
                                          action: () => r(!i),
                                      })
                                    : null,
                            ],
                        }),
                    });
                },
                children: (e) =>
                    (0, s.jsx)(W.m, {
                        ariaHidden: !0,
                        text: eh.intl.string(eh.t["UKOtz+"]),
                        children: (0, s.jsx)(C.D, {
                            ...e,
                            className: ex.IQ,
                            "aria-label": eh.intl.string(eh.t["UKOtz+"]),
                            children: (0, s.jsx)(el.MoreHorizontalIcon, { ref: u, size: "sm", color: "currentColor" }),
                        }),
                    }),
            }),
            (0, s.jsx)(es.Anchor, {
                ref: d,
                href: o,
                download: c,
                className: ex.op,
                children: (0, s.jsx)(en.DownloadIcon, { size: "sm", color: "currentColor" }),
            }),
        ],
    });
}
function eI(e) {
    return (0, s.jsx)(W.m, {
        ariaHidden: !0,
        text: eh.intl.string(eh.t["0PQYk3"]),
        children: (0, s.jsx)(C.D, {
            className: ex.R1,
            "aria-label": eh.intl.string(eh.t["0PQYk3"]),
            onClick: () => {
                (0, I.qf)((t) => (0, s.jsx)(eS, { ...e, ...t }));
            },
            children: (0, s.jsx)(ea.MaximizeIcon, { size: "sm", color: "currentColor" }),
        }),
    });
}
function ey(e) {
    let {
            url: t,
            fileName: n,
            fileSize: l,
            fileContents: a,
            expanded: i,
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
        x = a?.split("\n"),
        A = x?.length ?? 0,
        E = i ? 100 : 6,
        j = 0 === f,
        v = h && eo.WI.has(c),
        N = "";
    (j && i && A > E ? (N = "\n...") : j || (N = "..."),
        "" !== N &&
            (j
                ? (N += " " + eh.intl.formatToPlainString(eh.t.DQnFp2, { lines: A - E }))
                : (N += " " + eh.intl.formatToPlainString(eh.t["1+gGcK"], { formattedBytes: (0, eu.up)(f) }))));
    let I = x?.slice(0, E).join("\n") ?? "",
        y = i || E < A;
    return (0, s.jsxs)("div", {
        className: r()(C, ex.kL),
        children: [
            (0, s.jsx)(_.Ip, {
                className: r()(ex.FS, { [ex.KQ]: !i && !v }),
                style: { "--custom-plaintext-preview-collapsed-lines": 6 },
                children:
                    null == a
                        ? (0, s.jsx)(g.y, { className: ex.u1 })
                        : v
                          ? (0, s.jsx)(eA, { text: I, notice: N.trim() })
                          : (0, s.jsx)(eE, { text: I + N, language: c, wordWrap: d }),
            }),
            (0, s.jsxs)("div", {
                className: ex.qr,
                role: "group",
                "aria-label": eh.intl.string(eh.t.TlXA8e),
                children: [
                    y ? (0, s.jsx)(ej, { expanded: i, setExpanded: o, numLines: A, isWholeFile: j }) : null,
                    (0, s.jsx)(e_, { fileName: n, fileSize: l }),
                    (0, s.jsx)("div", { className: ex.Kb }),
                    (0, s.jsx)(ev, { language: c, setLanguage: u, align: "top" }),
                    null != a
                        ? (0, s.jsx)(eI, {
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
function eS(e) {
    let {
            url: t,
            fileName: n,
            fileSize: l,
            transitionState: i,
            language: r,
            wordWrap: o,
            renderMarkdown: c,
            fileContents: d,
            bytesLeft: h,
            onClose: p,
        } = e,
        [f, C] = a.useState(r),
        [x, A] = a.useState(o),
        [E, j] = a.useState(c),
        v = a.useRef(null),
        N = E && eo.WI.has(f),
        I = h > 0 ? `... ${eh.intl.formatToPlainString(eh.t["1+gGcK"], { formattedBytes: (0, eu.up)(h) })}` : "";
    return (
        a.useEffect(() => {
            function e(e) {
                if ((e.metaKey || e.ctrlKey) && "a" === e.key && null != v.current) {
                    let t = document.activeElement;
                    if ((0, u.vq)(t, HTMLInputElement) || (0, u.vq)(t, HTMLTextAreaElement)) return;
                    e.preventDefault();
                    let n = window.getSelection();
                    if (null != n) {
                        let e = document.createRange();
                        (e.selectNodeContents(v.current), n.removeAllRanges(), n.addRange(e));
                    }
                }
            }
            return (document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e));
        }, []),
        (0, s.jsx)(ei.d, {
            transitionState: i,
            "aria-label": eh.intl.string(eh.t["qxQjc+"]),
            size: "xxl",
            onClose: p,
            children: (0, s.jsxs)("div", {
                className: ex.jE,
                children: [
                    (0, s.jsx)(_.Ip, {
                        className: ex.ot,
                        children:
                            null == d
                                ? (0, s.jsx)(g.y, { className: ex.u1 })
                                : (0, s.jsx)("div", {
                                      ref: v,
                                      children: N
                                          ? (0, s.jsx)(
                                                K.tH,
                                                {
                                                    fallback: (0, s.jsx)(eE, {
                                                        text: d + I,
                                                        language: "",
                                                        wordWrap: x,
                                                    }),
                                                    children: (0, s.jsx)(eA, { text: d, notice: I }),
                                                },
                                                t,
                                            )
                                          : (0, s.jsx)(eE, { text: d + I, language: f, wordWrap: x }),
                                  }),
                    }),
                    (0, s.jsx)("div", {
                        role: "group",
                        "aria-label": eh.intl.string(eh.t.TlXA8e),
                        children: (0, s.jsxs)(m.E, {
                            color: "text-default",
                            className: ex.Hx,
                            variant: "body-sm/normal",
                            children: [
                                (0, s.jsx)(e_, { fileName: n, fileSize: l }),
                                (0, s.jsx)("div", { className: ex.Kb }),
                                (0, s.jsx)(ev, { language: f, setLanguage: C, align: "bottom" }),
                                (0, s.jsx)(eN, {
                                    wordWrap: x,
                                    setWordWrap: A,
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
let eb = a.memo(
    function (e) {
        let { url: t, fileName: n, fileSize: l, contentType: i, className: o, onClick: c, onContextMenu: u } = e,
            [d, m] = a.useState(n.split(".").slice(-1)[0]),
            [h, p] = a.useState(!1),
            [f, g] = a.useState(!0),
            [C, x] = a.useState(!0),
            {
                fileContents: A,
                bytesLeft: E,
                hadError: j,
            } = (function (e, t) {
                let [n, l] = a.useState(!1),
                    [s, i] = a.useState(null),
                    [r, o] = a.useState(1);
                return (
                    a.useEffect(() => {
                        !(async function () {
                            try {
                                let n = await fetch(e, { headers: { Range: "bytes=0-50000", Accept: "text/plain" } }),
                                    s = (function (e) {
                                        let t = e?.split("charset=").slice(-1)[0] ?? ep;
                                        try {
                                            return new TextDecoder(t);
                                        } catch (n) {
                                            if (e?.startsWith("text") || t.toLowerCase().includes("utf"))
                                                return new TextDecoder(ep);
                                            throw n;
                                        }
                                    })(t).decode(await n.arrayBuffer()),
                                    a = n.headers.get("content-range") ?? "0",
                                    r = n.headers.get("content-length") ?? "1",
                                    c = parseInt(a.split("/")[1]),
                                    u = Number.isNaN(c) ? 0 : c - parseInt(r),
                                    d = 0 === u ? s : s.slice(0, -1);
                                (i((0, em.sJ)(d)), o(u), l(!1));
                            } catch (e) {
                                (o(0), l(!0));
                            }
                        })();
                    }, [e, t]),
                    { fileContents: s, bytesLeft: r, hadError: n }
                );
            })(t, i),
            _ = (0, s.jsx)(O.A, { url: t, fileName: n, fileSize: l, onClick: c, onContextMenu: u, className: o });
        return j
            ? _
            : (0, s.jsx)(
                  K.tH,
                  {
                      fallback: _,
                      children: (0, s.jsx)(ey, {
                          url: t,
                          fileName: n,
                          fileSize: l,
                          fileContents: A,
                          bytesLeft: E,
                          expanded: h,
                          setExpanded: p,
                          language: d,
                          setLanguage: m,
                          wordWrap: f,
                          setWordWrap: g,
                          renderMarkdown: C,
                          setRenderMarkdown: x,
                          className: r()(ex.mr, o),
                      }),
                  },
                  t,
              );
    },
    (e, t) => e.url === t.url && e.className === t.className,
);
var eM = n(863922),
    eT = n(391820),
    ew = n(534890),
    eL = n(442433),
    ek = n(640708),
    eR = n(941971),
    eD = n(707539),
    eO = n(576705),
    eP = n(217366),
    eU = n(340833),
    eF = n(913642),
    eH = n(661191),
    eV = n(780061);
n(321073);
var eB = n(97808),
    eG = n(778712),
    ez = n(707606),
    eK = n(403362),
    eW = n(439511);
let eY = (0, ez.A)(function (e) {
        let { member: t, empty: n, guildId: l } = e;
        return n || null == t
            ? (0, s.jsx)("div", { className: eW.pO })
            : (0, s.jsx)("div", {
                  className: eW.pO,
                  children: (0, s.jsx)(eB.eu, {
                      src: t.getAvatarURL(l, 16),
                      "aria-label": t.username,
                      size: eG._3.SIZE_16,
                      className: eW.pO,
                  }),
              });
    }),
    eq = function (e) {
        let { partySize: t, members: n, minAvatarsShown: l = 1, maxAvatarsShown: a = 2, guildId: i } = e,
            { totalSize: r, knownSize: o } = t;
        if (r < l) return null;
        let u = c()(n)
                .filter(eK.Vq)
                .take(a)
                .map((e) => (0, s.jsx)(eY, { member: e, guildId: i }, e.id))
                .value(),
            d = r - o;
        for (let e = 0; e < d && u.length < a; e++)
            u.push((0, s.jsx)(eY, { empty: !0, guildId: i }, `empty-member-${e}`));
        let m = Math.max(Math.min(r - u.length, 99), 0);
        if (1 === m) {
            let e = n[a];
            u.push((0, s.jsx)(eY, { member: e, guildId: i }, e.id));
        }
        return (0, s.jsx)("div", {
            className: eW.iE,
            children: (0, s.jsxs)("div", {
                className: eW.S3,
                children: [u, m > 1 ? (0, s.jsxs)("div", { className: eW.Hi, children: ["+", m] }) : null],
            }),
        });
    };
var eQ = n(303727),
    eZ = n(681939);
function e$() {
    return (0, s.jsxs)("div", {
        className: eZ.kL,
        children: [
            (0, s.jsxs)("div", {
                className: eZ.zc,
                children: [
                    (0, s.jsx)("div", {
                        className: eZ.Kk,
                        children: (0, s.jsx)(A.TopicsIcon, {
                            size: "custom",
                            color: "currentColor",
                            className: eZ.l1,
                            width: 28,
                            height: 28,
                        }),
                    }),
                    (0, s.jsx)(eQ.A, { className: eZ.uf }),
                ],
            }),
            (0, s.jsx)(E.D, {
                className: eZ.wx,
                variant: "heading-xl/semibold",
                children: eh.intl.string(eh.t.yJHJei),
            }),
            (0, s.jsx)(m.E, {
                className: eZ.Qq,
                color: "text-default",
                variant: "body-md/normal",
                children: eh.intl.string(eh.t.p2dIh6),
            }),
        ],
    });
}
var eJ = n(652215),
    eX = n(670455),
    e0 = n(750557);
function e1(e) {
    let { summary: t, channel: l, members: i, guildId: r, unread: o, onClick: c } = e,
        [u, h] = a.useState(!1),
        p = (0, eD.aK)(eH.default.extractTimestamp(t.startId)),
        f = (0, d.bG)([eT.A], () => eT.A.summaryFeedback(t));
    function g(e, n) {
        (e.stopPropagation(), (0, eV.A)({ summary: t, channel: l, rating: n }));
    }
    let x = eO.A.can(eJ.xBc.MANAGE_MESSAGES, l);
    return (0, s.jsxs)(C.D, {
        className: e0.kL,
        onClick: c,
        onContextMenu: function (e) {
            x &&
                (0, eL.L3)(e, async () => {
                    let { default: e } = await n.e(443921).then(n.bind(n, 304232));
                    return (n) => (0, s.jsx)(e, { ...n, summary: t });
                });
        },
        onMouseEnter: () => h(!0),
        onMouseLeave: () => h(!1),
        children: [
            (0, s.jsx)(eR.A, { hovered: u, unread: o, className: e0.dM }),
            (0, s.jsx)("div", {
                className: e0.uV,
                children: (0, s.jsxs)("div", {
                    className: e0.Hw,
                    children: [
                        (0, s.jsx)(m.E, {
                            className: e0.vE,
                            color: "interactive-text-default",
                            variant: "body-xs/normal",
                            children: p,
                        }),
                        (0, s.jsx)(ek.A, { height: 4, width: 4, "aria-hidden": "true", className: e0.Om }),
                        (0, s.jsx)(ew.ChatIcon, { size: "xxs", color: "currentColor", className: e0.Kk }),
                        (0, s.jsx)(m.E, {
                            className: e0.U9,
                            color: "interactive-text-default",
                            variant: "body-xs/normal",
                            children: t.count,
                        }),
                        i.length > 0 &&
                            (0, s.jsxs)(s.Fragment, {
                                children: [
                                    (0, s.jsx)(ek.A, { height: 4, width: 4, "aria-hidden": "true", className: e0.Om }),
                                    (0, s.jsx)(eq, {
                                        partySize: { knownSize: i.length, totalSize: i.length },
                                        maxAvatarsShown: 3,
                                        members: i,
                                        guildId: r,
                                    }),
                                ],
                            }),
                    ],
                }),
            }),
            u &&
                null == f &&
                (0, s.jsxs)("div", {
                    className: e0.p_,
                    children: [
                        (0, s.jsx)(C.D, {
                            onClick: (e) => g(e, eX.P0.GOOD),
                            children: (0, s.jsx)(eF.A, { className: e0.O1, width: 12, height: 12 }),
                        }),
                        (0, s.jsx)(C.D, {
                            onClick: (e) => g(e, eX.P0.BAD),
                            children: (0, s.jsx)(eU.A, { className: e0.O1, width: 12, height: 12 }),
                        }),
                    ],
                }),
            (0, s.jsx)(m.E, { color: "text-strong", variant: "body-sm/semibold", className: e0.DD, children: t.topic }),
            (0, s.jsx)(m.E, {
                color: "text-default",
                variant: "body-sm/normal",
                className: e0.VA,
                children: t.summShort,
            }),
        ],
    });
}
function e3(e) {
    let { summaries: t, summariesMembers: n, channel: l, selectTopic: i, setOpen: r } = e,
        o = (0, d.bG)([eP.Ay], () => eP.Ay.getOldestUnreadMessageId(l.id)),
        c = a.useCallback(
            (e) => {
                (i(e), r(!1));
            },
            [i, r],
        );
    return t.length < 1
        ? (0, s.jsx)(e$, {})
        : (0, s.jsx)(s.Fragment, {
              children: t.map((e, t) => {
                  let a = n[t] ?? [];
                  return (0, s.jsx)(
                      e1,
                      {
                          summary: e,
                          channel: l,
                          members: a,
                          guildId: l.guild_id,
                          unread: null != o && eH.default.compare(e.endId, o) > 0,
                          onClick: () => c(t),
                      },
                      t,
                  );
              }),
          });
}
var e4 = n(253932),
    e2 = n(113494),
    e5 = n(782134),
    e6 = n(775602),
    e7 = n(73153),
    e9 = n(713021),
    e8 = n(527388),
    te = n(20504),
    tt = n(203982),
    tn = n(927813),
    tl = n(824744),
    ts = n(408822),
    ta = n(518950),
    ti = n(672245);
let tr = a.lazy(() => n.e(594436).then(n.bind(n, 660207)));
function to(e) {
    let { played: t, duration: n, currentTime: l } = e,
        a = null == n ? "--:--" : t ? (0, B.rB)(Math.ceil(n - l)) : (0, B.rB)(Math.ceil(n));
    return (0, s.jsx)(m.E, { variant: "body-sm/normal", className: ti.p0, tabularNumbers: !0, children: a });
}
let tc = a.memo(function (e) {
    let t,
        {
            src: n,
            volume: l = 1,
            onVolumeChange: i,
            onMute: o,
            waveform: c,
            durationSecs: u,
            onVolumeShow: h,
            onVolumeHide: p,
            onPlay: f,
            onPause: g,
            onError: x,
            playbackCacheKey: A,
        } = e,
        E = a.useRef(null),
        j = a.useMemo(() => (null != A ? e9.Ay.getPlaybackPosition(A) : 0), [A]),
        _ = (0, d.bG)([e9.Ay], () => e9.Ay.getPlaybackRate(e9.k0.VOICE_MESSAGE)),
        [v, N] = a.useState(j > 0),
        [I, y] = a.useState(j),
        [S, b] = a.useState(u),
        [M, T] = a.useState(!1),
        [w, L] = a.useState(!1),
        [k, R] = a.useState(!1);
    (0, H.b5)(() => L(!1), k);
    let D = a.useRef(null);
    (0, H.vL)(D);
    let [O, P] = a.useState(!1),
        [U, F] = a.useState("none"),
        [V, B] = a.useState(() => ("function" == typeof l ? l() : l)),
        G = a.useRef(void 0),
        z = a.useCallback(() => {
            (L((e) => !e), P(!0));
        }, []),
        K = a.useCallback(() => {
            F("metadata");
        }, []),
        W = a.useCallback((e) => {
            let t = e.currentTarget.duration;
            isNaN(t) || b(t);
        }, []),
        Y = a.useCallback(
            (e) => {
                null != u &&
                    null != A &&
                    e7.h.dispatch({ type: "MEDIA_PLAYBACK_POSITION_UPDATE", cacheKey: A, position: e, duration: u });
            },
            [A, u],
        ),
        q = a.useCallback(() => {
            (L(!1),
                null == G.current &&
                    (G.current = setTimeout(() => {
                        (N(!1), P(!1), (G.current = void 0));
                    }, 500)));
        }, []),
        Q = a.useCallback(() => {
            k || (Y(0), q());
        }, [q, k, Y]),
        Z = a.useCallback((e) => {
            let t = E.current;
            null != t && (y(e), (t.currentTime = e), N(!0));
        }, []),
        $ = a.useCallback(() => {
            let e = E.current;
            if (null == e) return;
            let t = e.error;
            x?.(t);
        }, [x]),
        J = a.useCallback(
            (e) => {
                let t = (0, tl.w)(e, 1);
                (T(0 === t), B(t), i?.(t));
            },
            [i],
        ),
        X = a.useCallback(() => {
            (T(!M), o?.(!M));
        }, [M, o]),
        ee = a.useCallback(() => {
            R(!0);
        }, []),
        et = a.useCallback(() => {
            (R(!1), I === S && q(), Y(I));
        }, [I, S, q, Y]),
        en = a.useCallback(
            (e) => {
                let t = E.current;
                null == S || null == t || (Z(e * S), clearTimeout(G.current), (G.current = void 0));
            },
            [S, Z],
        );
    a.useEffect(() => {
        !v && w && N(!0);
    }, [w, v]);
    let el = a.useRef(null),
        es = { played: O, currentTime: I, onPause: g, onPlay: f },
        ea = a.useRef(es);
    (a.useEffect(() => {
        ea.current = es;
    }),
        a.useEffect(() => {
            j > 0 && Z(j);
        }, [j, Z]),
        a.useEffect(() => {
            let e;
            return (
                w &&
                    !k &&
                    (e = setInterval(() => {
                        Y(E.current?.currentTime ?? 0);
                    }, tn.A.Millis.SECOND)),
                () => {
                    null != e && clearInterval(e);
                }
            );
        }, [w, k, Y]),
        a.useEffect(() => {
            let { played: e, currentTime: t, onPause: n, onPlay: l } = ea.current;
            if (e || w)
                if (w) ((el.current = performance.now()), l?.(!1, t, (E.current?.duration ?? 0) * tn.A.Millis.SECOND));
                else {
                    let e = performance.now(),
                        l = el.current;
                    (n?.(t, null != l ? (e - l) / 1e3 : 0), Y(t), (el.current = null));
                }
        }, [w, n, S, Y]),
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
                    tt._.dispatch(eJ.jej.VOICE_MESSAGE_PLAYBACK_STARTED, { src: n }),
                    tt._.subscribe(eJ.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e),
                    () => {
                        tt._.unsubscribe(eJ.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e);
                    }
                );
            function e(e) {
                let { src: t } = e;
                n !== t && L(!1);
            }
        }, [n, w, L]));
    let ei = w ? e2.PauseIcon : e5.PlayIcon,
        er = w ? eh.intl.string(eh.t["3XohGn"]) : eh.intl.string(eh.t.AlHqHT),
        eo = eh.intl.formatToPlainString(eh.t.LgCPMt, { playbackRate: _ }),
        ec = `${_.toString().replace(/^0/, "")}X`;
    t =
        "Safari" === platform.name
            ? (0, s.jsx)(a.Suspense, {
                  children: (0, s.jsx)(tr, {
                      ref: E,
                      className: ti.Zn,
                      src: n,
                      preload: U,
                      playing: w && !k,
                      onEnded: Q,
                      onLoadedMetadata: W,
                      onError: $,
                      muted: M,
                      volume: V,
                      playbackRate: _,
                  }),
              })
            : (0, s.jsx)(e8.A, {
                  ref: E,
                  className: ti.Zn,
                  controls: !1,
                  preload: U,
                  onEnded: Q,
                  onLoadedMetadata: W,
                  onError: $,
                  muted: M,
                  volume: V,
                  playbackRate: _,
                  playing: w && !k,
                  children: (0, s.jsx)("source", { src: n }),
              });
    let eu = (0, d.bG)([e6.Ay], () => e6.Ay.useReducedMotion);
    return (0, s.jsxs)("div", {
        ref: D,
        className: r()(ti.kL, { [ti.he]: w }),
        onMouseEnter: K,
        role: "region",
        "aria-label": eh.intl.string(eh.t.c8U6xd),
        children: [
            (0, s.jsx)("div", {
                className: ti.Kl,
                children: (0, s.jsx)("div", { className: r()(ti.fq, { [ti.VN]: eu }) }),
            }),
            (0, s.jsx)(C.D, {
                className: ti.k0,
                onClick: z,
                "aria-label": er,
                children: (0, s.jsx)(ei, { className: ti.uZ, color: "currentColor", size: "sm" }),
            }),
            (0, s.jsx)(ts.A, {
                className: ti.ou,
                waveform: c,
                currentTime: I,
                duration: S ?? 1,
                playing: w,
                played: v,
                onDrag: en,
                onDragStart: ee,
                onDragEnd: et,
            }),
            (0, s.jsx)(to, { played: v, currentTime: I, duration: S }),
            (0, s.jsx)(C.D, {
                className: ti.LJ,
                onClick: () => {
                    var e, t;
                    let n;
                    return (
                        (n = (ta.CA.indexOf(_) + 1) % ta.CA.length),
                        void ((e = ta.CA[n]),
                        (t = e9.k0.VOICE_MESSAGE),
                        e7.h.dispatch({ type: "MEDIA_PLAYBACK_RATE_UPDATE", rate: e, playbackType: t }))
                    );
                },
                "aria-label": eo,
                children: (0, s.jsx)(m.E, { variant: "body-xs/semibold", className: ti.Sn, children: ec }),
            }),
            (0, s.jsx)(te.A, {
                className: ti.bk,
                iconClassName: ti._j,
                iconColor: "currentColor",
                sliderWrapperClassName: ti.MQ,
                muted: M,
                value: (0, tl.M)(V, 1),
                minValue: 0,
                maxValue: 1,
                currentWindow: window,
                onValueChange: J,
                onToggleMute: X,
                onVolumeShow: h,
                onVolumeHide: p,
            }),
            t,
        ],
    });
});
var tu = n(287809),
    td = n(147925),
    tm = n(129230),
    th = n(587481),
    tp = n(838541),
    tf = n(521732),
    tg = n(650583),
    tC = n(959760);
function tx(e) {
    return (t) => {
        (e?.(t), (0, th.ls)(t));
    };
}
function tA(e) {
    return (t) => {
        (e?.(t), (0, th.y5)(t));
    };
}
function tE(e) {
    let { altText: t, altButtonRef: n } = e;
    return (0, s.jsxs)("div", {
        role: "dialog",
        "aria-label": eh.intl.string(eh.t.fSiQ3A),
        className: tC.ob,
        tabIndex: -1,
        onKeyDown: (e) => {
            e.key === tg.N$.Escape && setTimeout(() => n.current?.focus(), 0);
        },
        children: [
            (0, s.jsx)(m.E, {
                variant: "body-xs/semibold",
                color: "none",
                tag: "span",
                className: tC.k_,
                children: eh.intl.string(eh.t.fSiQ3A),
            }),
            (0, s.jsx)(m.E, { variant: "body-md/normal", color: "none", tag: "span", className: tC.a7, children: t }),
        ],
    });
}
function tj(e) {
    let { alt: t, disableAltTextDisplay: n = !1, hiddenSpoilers: l = !1 } = e;
    return !n && e4._z.getSetting() && null != t && "" !== t && !l;
}
function t_(e) {
    let {
            alt: t,
            controlsVisible: n = !0,
            disableAltTextDisplay: l = !1,
            hiddenSpoilers: i = !1,
            reducedSizeAltTextButton: o = !1,
        } = e,
        c = a.useContext(H.wH),
        [u, d] = a.useState(!1),
        m = a.useRef(null);
    return !c && (n || u) && null != t && tj({ alt: t, disableAltTextDisplay: l, hiddenSpoilers: i })
        ? (0, s.jsx)("div", {
              className: tC.NO,
              children: (0, s.jsx)(h.Y, {
                  targetElementRef: m,
                  animation: h.Y.Animation.FADE,
                  renderPopout: () => (0, s.jsx)(tE, { altText: t, altButtonRef: m }),
                  children: (e) =>
                      (0, s.jsx)(p.vN, {
                          offset: 4,
                          children: (0, s.jsx)("button", {
                              ...e,
                              type: "button",
                              ref: m,
                              "aria-label": eh.intl.string(eh.t.fSiQ3A),
                              onMouseEnter: () => d(!0),
                              onMouseLeave: () => d(!1),
                              className: r()(tC.DV, { [tC.yZ]: !0, [tC.I5]: o }),
                              children: eh.intl.string(eh.t.jCV1Tz),
                          }),
                      }),
              }),
          })
        : null;
}
function tv(e) {
    let {
            onVolumeChange: t,
            onMute: n,
            volume: l,
            autoMute: i,
            alt: r,
            renderAdjacentContent: o,
            renderOverlayContent: c,
            disableAltTextDisplay: u = !1,
            hiddenSpoilers: d,
            mosaicStyleAlt: h,
            mediaLayoutType: p,
            reducedSizeAltTextButton: f,
            ...g
        } = e,
        C = tx(t),
        x = tA(n);
    ((l = null == l ? th.v1 : l), (i = null == i ? th.uj : i));
    let A = a.useContext(H.wH),
        [E, j] = a.useState(!0),
        _ = p === tp.d.MOSAIC || !0 === h,
        v = !A && E && !u && e4._z.getSetting() && null != r && "" !== r && !0 !== d;
    return (0, s.jsxs)(a.Fragment, {
        children: [
            (0, s.jsx)(z.A, {
                ...g,
                alt: r,
                autoMute: i,
                mediaLayoutType: p,
                onControlsHide: () => j(!1),
                onControlsShow: () => j(!0),
                onMute: x,
                onVolumeChange: C,
                renderLinkComponent: tb,
                renderOverlayContent: c,
                volume: l,
            }),
            null != o && o(),
            _ &&
                (0, s.jsx)(t_, {
                    alt: r,
                    controlsVisible: E,
                    disableAltTextDisplay: u,
                    hiddenSpoilers: d,
                    reducedSizeAltTextButton: f,
                }),
            !_ &&
                v &&
                (0, s.jsx)(m.E, {
                    variant: "body-xs/medium",
                    color: "text-muted",
                    tag: "span",
                    className: tC.R5,
                    children: r,
                }),
        ],
    });
}
function tN(e) {
    return (0, s.jsx)(tv, { ...e });
}
function tI(e) {
    let {
            onVolumeChange: t,
            volume: n,
            onMute: l,
            onVolumeShow: i,
            onVolumeHide: r,
            renderAdjacentContent: o,
            ...c
        } = e,
        u = tx(t),
        d = tA(l);
    return (
        (n = null == n ? th.v1 : n),
        (0, s.jsxs)(a.Fragment, {
            children: [
                (0, s.jsx)(G, {
                    ...c,
                    onVolumeChange: u,
                    onMute: d,
                    onVolumeShow: i,
                    onVolumeHide: r,
                    volume: n,
                    autoMute: function () {
                        return !1;
                    },
                    renderLinkComponent: tb,
                }),
                null != o && o(),
            ],
        })
    );
}
function ty(e) {
    let { onVolumeChange: t, volume: n, onMute: l, ...a } = e,
        i = tx(t),
        r = tA(l);
    return ((n = null == n ? th.v1 : n), (0, s.jsx)(tc, { ...a, onVolumeChange: i, onMute: r, volume: n }));
}
function tS(e) {
    let {
            alt: t,
            hiddenSpoilers: n,
            renderAdjacentContent: l,
            containerClassName: i,
            imageContainerClassName: o,
            disableAltTextDisplay: c = !1,
            reducedSizeAltTextButton: u = !1,
            mediaLayoutType: d,
            imageContainerStyle: f,
            mosaicStyleAlt: g,
        } = e,
        C = d === tp.d.MOSAIC || !0 === g,
        x = !c && e4._z.getSetting() && null != t && "" !== t && !0 !== n,
        A = a.createRef();
    return (0, s.jsxs)("div", {
        className: r()(tC.fo, i),
        children: [
            (0, s.jsxs)("div", {
                className: r()(tC.ZS, o),
                style: f,
                children: [(0, s.jsx)(L, { ...e }), null != l && l()],
            }),
            C &&
                x &&
                (0, s.jsx)("div", {
                    className: tC.Y1,
                    children: (0, s.jsx)(h.Y, {
                        targetElementRef: A,
                        animation: h.Y.Animation.FADE,
                        renderPopout: () => (0, s.jsx)(tE, { altText: t, altButtonRef: A }),
                        children: (e) =>
                            (0, s.jsx)(p.vN, {
                                offset: 4,
                                children: (0, s.jsx)("button", {
                                    ...e,
                                    type: "button",
                                    ref: A,
                                    "aria-label": eh.intl.string(eh.t.fSiQ3A),
                                    className: r()(tC.DV, { [tC.I5]: u }),
                                    children: eh.intl.string(eh.t.jCV1Tz),
                                }),
                            }),
                    }),
                }),
            !C &&
                x &&
                (0, s.jsx)(m.E, {
                    variant: "body-xs/medium",
                    color: "text-muted",
                    tag: "span",
                    className: tC.R5,
                    children: t,
                }),
        ],
    });
}
function tb(e) {
    return (0, s.jsx)(k.A, { ...e });
}
function tM(e) {
    let { renderAdjacentContent: t, ...n } = e;
    return (0, s.jsxs)(a.Fragment, { children: [(0, s.jsx)(eb, { ...n }), null != t && t()] });
}
function tT(e) {
    return (0, s.jsx)(O.A, { ...e });
}
var tw = (((l = {})[(l.OLD_MESSAGES = 0)] = "OLD_MESSAGES"), (l[(l.REPLY = 1)] = "REPLY"), l);
let tL = (e) => {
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
                      className: r()(tC.Sg, l),
                      children: [
                          (0, s.jsx)("div", {
                              className: tC.$I,
                              children: (function (e) {
                                  switch (e) {
                                      case 0:
                                          return eh.intl.string(eh.t["4EvBbw"]);
                                      case 1:
                                          return eh.intl.string(eh.t["1J6Xq7"]);
                                      default:
                                          return (0, eK.xb)(e);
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
                                                    return eh.intl.string(eh.t.gpoQsB);
                                                case 1:
                                                    return eh.intl.string(eh.t.k3RM8z);
                                                default:
                                                    return (0, eK.xb)(e);
                                            }
                                        })(t),
                                        onClick: a,
                                    }),
                                })
                              : (0, s.jsx)(g.y, {
                                    type: g.y.Type.PULSING_ELLIPSIS,
                                    className: tC.u1,
                                    itemClassName: tC.$N,
                                }),
                      ],
                  }),
    });
};
function tk(e) {
    let { onClick: t, loading: n, className: l } = e;
    return (0, s.jsx)(P.Y.Consumer, {
        children: (e) =>
            e.disableInteractions
                ? null
                : (0, s.jsxs)(C.D, {
                      className: r()(tC._5, l),
                      onClick: t,
                      focusProps: { offset: { top: 4, right: 4, bottom: 12, left: 4 } },
                      children: [
                          (0, s.jsx)("div", { className: tC.$I, children: eh.intl.string(eh.t["1zUvlw"]) }),
                          n
                              ? (0, s.jsx)(g.y, {
                                    type: g.y.Type.PULSING_ELLIPSIS,
                                    className: tC.u1,
                                    itemClassName: tC.$N,
                                })
                              : (0, s.jsx)("div", {
                                    className: r()(tC.hQ, tC.d3),
                                    children: eh.intl.string(eh.t.TdQXA8),
                                }),
                      ],
                  }),
    });
}
function tR(e) {
    let { content: t, channelId: n } = e,
        [l] = a.useState(() => (0, U.Ld)("NewMessagesBarJumpToNewMessages_")),
        i = a.useCallback(() => {
            let e = eP.Ay.ackMessageId(n);
            null != e
                ? v.A.jumpToMessage({ channelId: n, messageId: e, offset: 1, context: "Mark As Read" })
                : v.A.jumpToMessage({
                      channelId: n,
                      messageId: eH.default.castChannelIdAsMessageId(n),
                      offset: 1,
                      context: "Mark As Read",
                  });
        }, [n]),
        o = a.useCallback(() => {
            (0, N.I_)(n, {
                section: eJ.JJy.NEW_MESSAGES_BANNER,
                object: eJ.ZSU.MARK_CHANNEL_AS_READ_BUTTON,
                objectType: eJ.btD.ACK_MANUAL,
            });
        }, [n]),
        { disableInteractions: c } = a.useContext(P.Y);
    return c
        ? null
        : (0, s.jsxs)("div", {
              className: r()(tC.eb, { [tC.y7]: c }),
              children: [
                  (0, s.jsx)(p.vN, {
                      offset: 4,
                      children: (0, s.jsx)("button", {
                          type: "button",
                          className: tC.$I,
                          onClick: i,
                          "aria-label": eh.intl.string(eh.t.z0Mkp3),
                          "aria-describedby": l,
                          children: (0, s.jsx)("span", { id: l, className: tC.Ln, children: t }),
                      }),
                  }),
                  (0, s.jsx)("div", {
                      className: tC._o,
                      children: (0, s.jsx)(p.vN, {
                          offset: 4,
                          children: (0, s.jsxs)("button", {
                              type: "button",
                              onClick: o,
                              className: tC.hQ,
                              children: [
                                  (0, s.jsx)("span", { className: tC.vE, children: eh.intl.string(eh.t.e6RscS) }),
                                  (0, s.jsx)(x.ChatCheckIcon, { size: "md", color: "currentColor", className: tC.t3 }),
                              ],
                          }),
                      }),
                  }),
              ],
          });
}
function tD(e) {
    let { channel: t, content: n, scrollManager: l } = e,
        { disableInteractions: i } = a.useContext(P.Y),
        o = a.useRef(null),
        [h, p] = a.useState(null),
        f = a.useRef(null),
        g = (0, d.yK)([eT.A], () => eT.A.summaries(t.id) ?? [], [t]),
        I = (0, D.Ay)(g);
    a.useEffect(() => {
        c().isEqual(I, g) ||
            tm.default.track(eJ.HAw.SUMMARIES_TOPICS_PILL_VIEWED, {
                num_summaries: g.length,
                message_counts: g.map((e) => e.count),
                start_message_ids: g.map((e) => e.startId),
                end_message_ids: g.map((e) => e.endId),
                num_participants: g.map((e) => e.people.length),
                guild_id: t.guild_id,
                channel_id: t.id,
                channel_type: t.type,
            });
    }, [g, I, t.guild_id, t.id, t.type]);
    let y = (0, d.bG)(
            [tu.default],
            () => g?.map((e) => e.people?.map((e) => tu.default.getUser(e) ?? null).filter(eK.Vq)) ?? [],
            [g],
            tO,
        ),
        { index: S, topVisibleMessage: b } = (0, d.cf)([eT.A], () => ({
            index: eT.A.visibleSummaryIndex(),
            topVisibleMessage: eT.A.topVisibleMessage(),
        })),
        M = g?.[S ?? -1]?.topic;
    null == M && null == b && g?.length >= 1 && (M = g[0]?.topic);
    let T = a.useMemo(
            () =>
                c().throttle(
                    () => {
                        (0, eM.C6)(null);
                    },
                    1200,
                    { trailing: !1 },
                ),
            [],
        ),
        w = a.useCallback(() => {
            T();
        }, [T]),
        [L, k] = a.useState(!1),
        O = a.useCallback(() => {
            (tm.default.track(eJ.HAw.SUMMARIES_TOPICS_PILL_TOGGLED, {
                topics_dropdown_open: !L,
                num_summaries: g.length,
                message_counts: g.map((e) => e.count),
                start_message_ids: g.map((e) => e.startId),
                end_message_ids: g.map((e) => e.endId),
                num_participants: g.map((e) => e.people.length),
                guild_id: t.guild_id,
                channel_id: t.id,
                channel_type: t.type,
            }),
                k(!L));
        }, [L, g, k, t]),
        U = a.useCallback(
            function (e) {
                let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tf.eh.PILL_DROPDOWN,
                    s = g[e];
                null != s &&
                    ((0, eM.sK)(t.id, s.id),
                    (0, eM.C6)(t.id, s.id),
                    l.removeAutomaticAnchorCallback(w),
                    l.addScrollCompleteCallback(function e() {
                        (l.removeScrollCompleteCallback(e),
                            setTimeout(() => {
                                l.addAutomaticAnchorCallback(w, !1);
                            }, 100));
                    }),
                    tm.default.track(eJ.HAw.SUMMARIES_TOPIC_CLICKED, {
                        source: n,
                        message_id: s.startId,
                        guild_id: t.guild_id,
                        channel_id: t.id,
                        channel_type: t.type,
                    }),
                    v.A.jumpToMessage({
                        channelId: t.id,
                        messageId: s.startId,
                        flash: !0,
                        offset: 0,
                        jumpType: R.vx.ANIMATED,
                        context: "Summary Jump",
                    }));
            },
            [g, t, w, l],
        ),
        H = a.useCallback((e) => {
            k(e);
            let t = f.current?.scrollTop;
            null != t && p(t);
        }, []);
    a.useEffect(() => {
        null != h && L && f.current?.scrollTo({ top: h });
    }, [h, L]);
    let V = a.useCallback(
        (e) => {
            ((0, u.vq)(e.target) && o.current?.contains(e.target)) ||
                (L &&
                    tm.default.track(eJ.HAw.SUMMARIES_TOPICS_PILL_TOGGLED, {
                        topics_dropdown_open: !1,
                        num_summaries: g.length,
                        message_counts: g.map((e) => e.count),
                        start_message_ids: g.map((e) => e.startId),
                        end_message_ids: g.map((e) => e.endId),
                        num_participants: g.map((e) => e.people.length),
                        guild_id: t.guild_id,
                        channel_id: t.id,
                        channel_type: t.type,
                    }),
                H(!1));
        },
        [L, g, t, H],
    );
    (a.useEffect(
        () => (
            l.addAutomaticAnchorCallback(w),
            () => {
                l.removeAutomaticAnchorCallback(w);
            }
        ),
        [l, w],
    ),
        a.useEffect(() => {
            (0, eM.$T)(t.id);
        }, [t.id]),
        a.useEffect(
            () => (
                document.addEventListener("mousedown", V),
                () => {
                    document.removeEventListener("mousedown", V);
                }
            ),
            [V],
        ));
    let B = a.useMemo(
            () => (0, s.jsx)(e3, { channel: t, summaries: g, summariesMembers: y, selectTopic: U, setOpen: H }),
            [g, y, U, H, t],
        ),
        G = a.useCallback(() => {
            let e = eP.Ay.ackMessageId(t.id);
            null != e
                ? v.A.jumpToMessage({ channelId: t.id, messageId: e, offset: 1, context: "Mark As Read" })
                : v.A.jumpToMessage({
                      channelId: t.id,
                      messageId: eH.default.castChannelIdAsMessageId(t.id),
                      offset: 1,
                      context: "Mark As Read",
                  });
        }, [t.id]),
        z = a.useCallback(() => {
            (0, N.I_)(t.id, {
                section: eJ.JJy.NEW_TOPICS_BAR,
                object: eJ.ZSU.MARK_CHANNEL_AS_READ_BUTTON,
                objectType: eJ.btD.ACK_MANUAL,
            });
        }, [t.id]),
        K = eh.intl.string(eh.t["38qwgO"]);
    return (
        g.length > 0 && (K = "" === M || null == M ? eh.intl.string(eh.t.DwnFuG) : M),
        i
            ? null
            : (0, s.jsxs)("div", {
                  ref: o,
                  className: r()(tC.dw, tC.jh),
                  children: [
                      (0, s.jsx)("div", {
                          className: tC.qm,
                          children: (0, s.jsx)(C.D, {
                              className: tC.TQ,
                              "aria-label": eh.intl.string(eh.t.RT3MPz),
                              onClick: O,
                              children: (0, s.jsxs)("div", {
                                  className: r()({ [tC.hN]: !L, [tC.Ap]: L }),
                                  children: [
                                      (0, s.jsx)(A.TopicsIcon, { size: "xs", color: "currentColor", className: tC.Vd }),
                                      (0, s.jsx)(m.E, {
                                          variant: "body-sm/medium",
                                          className: r()(tC.$U, tC.lc),
                                          children: K,
                                      }),
                                      (0, s.jsx)(td.A, {
                                          width: 16,
                                          height: 16,
                                          direction: td.A.Directions.DOWN,
                                          className: tC.HB,
                                      }),
                                  ],
                              }),
                          }),
                      }),
                      (0, s.jsx)(C.D, { onClick: G, className: tC.ij, children: n }),
                      (0, s.jsxs)(C.D, {
                          onClick: z,
                          className: r()(tC.hQ, tC.NX),
                          children: [
                              (0, s.jsx)("div", { className: tC.$U, children: eh.intl.string(eh.t.e6RscS) }),
                              (0, s.jsx)(x.ChatCheckIcon, { size: "md", color: "currentColor", className: tC.t3 }),
                          ],
                      }),
                      L &&
                          (0, s.jsxs)("div", {
                              className: tC.A1,
                              children: [
                                  (0, s.jsxs)("div", {
                                      className: tC.ke,
                                      children: [
                                          (0, s.jsxs)("div", {
                                              className: tC.Ne,
                                              children: [
                                                  (0, s.jsx)(A.TopicsIcon, {
                                                      size: "custom",
                                                      color: "currentColor",
                                                      className: tC.vl,
                                                      width: 18,
                                                      height: 20,
                                                  }),
                                                  (0, s.jsx)(E.D, {
                                                      variant: "heading-sm/semibold",
                                                      color: "text-strong",
                                                      lineClamp: 1,
                                                      children: eh.intl.string(eh.t.q21fUr),
                                                  }),
                                                  (0, s.jsx)(F.A, { className: tC.Zx }),
                                              ],
                                          }),
                                          (0, s.jsx)(C.D, {
                                              "aria-label": eh.intl.string(eh.t.cpT0Cq),
                                              onClick: O,
                                              className: tC.oX,
                                              children: (0, s.jsx)(j.XSmallIcon, { size: "md", color: "currentColor" }),
                                          }),
                                      ],
                                  }),
                                  (0, s.jsx)(_.Ip, { ref: f, className: tC.Pe, fade: !0, children: B }),
                              ],
                          }),
                  ],
              })
    );
}
function tO(e, t) {
    return (
        null != t &&
        e.length === t.length &&
        !e.some((e, n) => {
            var l;
            return null == (l = t[n]) || e.length !== l.length || !!e.some((e, t) => l[t] !== e);
        })
    );
}
function tP(e) {
    let { channel: t, scrollManager: n } = e,
        { disableInteractions: l } = a.useContext(P.Y),
        i = a.useRef(null),
        [o, h] = a.useState(null),
        p = a.useRef(null),
        f = (0, d.yK)([eT.A], () => eT.A.summaries(t.id) ?? [], [t]),
        g = (0, D.Ay)(f);
    a.useEffect(() => {
        c().isEqual(g, f) ||
            tm.default.track(eJ.HAw.SUMMARIES_TOPICS_PILL_VIEWED, {
                num_summaries: f.length,
                message_counts: f.map((e) => e.count),
                start_message_ids: f.map((e) => e.startId),
                end_message_ids: f.map((e) => e.endId),
                num_participants: f.map((e) => e.people.length),
                guild_id: t.guild_id,
                channel_id: t.id,
                channel_type: t.type,
            });
    }, [f, g, t.guild_id, t.id, t.type]);
    let x = (0, d.bG)(
            [tu.default],
            () => f?.map((e) => e.people?.map((e) => tu.default.getUser(e) ?? null).filter(eK.Vq)) ?? [],
            [f],
            tO,
        ),
        { index: N, topVisibleMessage: I } = (0, d.cf)([eT.A], () => ({
            index: eT.A.visibleSummaryIndex(),
            topVisibleMessage: eT.A.topVisibleMessage(),
        })),
        y = N ?? -1,
        S = f?.[y]?.topic;
    null == S && null == I && f?.length >= 1 && (S = f[0]?.topic);
    let b = a.useMemo(() => c().get(f, y - 1), [y, f]),
        M = a.useMemo(() => c().get(f, y + 1), [y, f]),
        T = a.useMemo(
            () =>
                c().throttle(
                    () => {
                        (0, eM.C6)(null);
                    },
                    1200,
                    { trailing: !1 },
                ),
            [],
        ),
        w = a.useCallback(() => {
            T();
        }, [T]),
        [L, k] = a.useState(!1),
        O = a.useCallback(() => {
            (tm.default.track(eJ.HAw.SUMMARIES_TOPICS_PILL_TOGGLED, {
                topics_dropdown_open: !L,
                num_summaries: f.length,
                message_counts: f.map((e) => e.count),
                start_message_ids: f.map((e) => e.startId),
                end_message_ids: f.map((e) => e.endId),
                num_participants: f.map((e) => e.people.length),
                guild_id: t.guild_id,
                channel_id: t.id,
                channel_type: t.type,
            }),
                k(!L));
        }, [L, f, k, t]),
        U = a.useCallback(
            function (e) {
                let l = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tf.eh.PILL_DROPDOWN,
                    s = f[e];
                null != s &&
                    ((0, eM.sK)(t.id, s.id),
                    (0, eM.C6)(t.id, s.id),
                    n.removeAutomaticAnchorCallback(w),
                    n.addScrollCompleteCallback(function e() {
                        (n.removeScrollCompleteCallback(e),
                            setTimeout(() => {
                                n.addAutomaticAnchorCallback(w, !1);
                            }, 100));
                    }),
                    tm.default.track(eJ.HAw.SUMMARIES_TOPIC_CLICKED, {
                        source: l,
                        message_id: s.startId,
                        guild_id: t.guild_id,
                        channel_id: t.id,
                        channel_type: t.type,
                    }),
                    v.A.jumpToMessage({
                        channelId: t.id,
                        messageId: s.startId,
                        flash: !0,
                        offset: 0,
                        jumpType: R.vx.ANIMATED,
                        context: "Summary Jump",
                    }));
            },
            [f, t, w, n],
        ),
        H = a.useCallback(() => {
            U(y - 1, tf.eh.PILL_NEXT_ARROW);
        }, [U, y]),
        V = a.useCallback(() => {
            U(y + 1, tf.eh.PILL_PREVIOUS_ARROW);
        }, [y, U]),
        B = a.useCallback((e) => {
            k(e);
            let t = p.current?.scrollTop;
            null != t && h(t);
        }, []);
    a.useEffect(() => {
        null != o && L && p.current?.scrollTo({ top: o });
    }, [o, L]);
    let G = a.useCallback(
        (e) => {
            ((0, u.vq)(e.target) && i.current?.contains(e.target)) ||
                (L &&
                    tm.default.track(eJ.HAw.SUMMARIES_TOPICS_PILL_TOGGLED, {
                        topics_dropdown_open: !1,
                        num_summaries: f.length,
                        message_counts: f.map((e) => e.count),
                        start_message_ids: f.map((e) => e.startId),
                        end_message_ids: f.map((e) => e.endId),
                        num_participants: f.map((e) => e.people.length),
                        guild_id: t.guild_id,
                        channel_id: t.id,
                        channel_type: t.type,
                    }),
                B(!1));
        },
        [L, f, t, B],
    );
    (a.useEffect(
        () => (
            n.addAutomaticAnchorCallback(w),
            () => {
                n.removeAutomaticAnchorCallback(w);
            }
        ),
        [n, w],
    ),
        a.useEffect(() => {
            (0, eM.$T)(t.id);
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
        () => (0, s.jsx)(e3, { channel: t, summaries: f, summariesMembers: x, selectTopic: U, setOpen: B }),
        [f, x, U, B, t],
    );
    if (!(0, d.bG)([eT.A], () => eT.A.shouldShowTopicsBar())) return null;
    let K = eh.intl.string(eh.t["38qwgO"]);
    return (
        f.length > 0 && (K = "" === S || null == S ? eh.intl.string(eh.t.DwnFuG) : S),
        l
            ? null
            : (0, s.jsxs)("div", {
                  ref: i,
                  className: r()(tC.$T, tC.jh),
                  children: [
                      (0, s.jsxs)("div", {
                          className: tC.sE,
                          children: [
                              (0, s.jsx)(C.D, {
                                  className: tC.LP,
                                  "aria-label": eh.intl.string(eh.t.RT3MPz),
                                  onClick: O,
                                  children: (0, s.jsxs)("div", {
                                      className: r()({ [tC.Nv]: !L, [tC.An]: L }),
                                      children: [
                                          (0, s.jsx)(A.TopicsIcon, {
                                              size: "xs",
                                              color: "currentColor",
                                              className: tC.Np,
                                          }),
                                          (0, s.jsx)(m.E, { className: tC.r1, variant: "body-sm/medium", children: K }),
                                          (0, s.jsx)(td.A, {
                                              width: 16,
                                              height: 16,
                                              direction: td.A.Directions.DOWN,
                                              className: tC._l,
                                          }),
                                      ],
                                  }),
                              }),
                              (0, s.jsxs)("div", {
                                  className: tC.Yk,
                                  children: [
                                      (0, s.jsx)(C.D, {
                                          "aria-label": eh.intl.string(eh.t["4huCnC"]),
                                          onClick: V,
                                          className: r()(tC.ZM, tC.vz, { [tC.jf]: null == M }),
                                          children: (0, s.jsx)(td.A, {
                                              width: 16,
                                              height: 16,
                                              direction: td.A.Directions.UP,
                                          }),
                                      }),
                                      (0, s.jsx)(C.D, {
                                          "aria-label": eh.intl.string(eh.t["58KOoF"]),
                                          onClick: H,
                                          className: r()(tC.ZM, tC.mt, { [tC.jf]: null == b }),
                                          children: (0, s.jsx)(td.A, {
                                              width: 16,
                                              height: 16,
                                              direction: td.A.Directions.DOWN,
                                          }),
                                      }),
                                  ],
                              }),
                          ],
                      }),
                      L &&
                          (0, s.jsxs)("div", {
                              className: tC.A1,
                              children: [
                                  (0, s.jsxs)("div", {
                                      className: tC.ke,
                                      children: [
                                          (0, s.jsxs)("div", {
                                              className: tC.Ne,
                                              children: [
                                                  (0, s.jsx)(A.TopicsIcon, {
                                                      size: "custom",
                                                      color: "currentColor",
                                                      className: tC.vl,
                                                      width: 18,
                                                      height: 20,
                                                  }),
                                                  (0, s.jsx)(E.D, {
                                                      variant: "heading-sm/semibold",
                                                      color: "text-strong",
                                                      lineClamp: 1,
                                                      children: eh.intl.string(eh.t.q21fUr),
                                                  }),
                                                  (0, s.jsx)(F.A, { className: tC.Zx }),
                                              ],
                                          }),
                                          (0, s.jsx)(C.D, {
                                              "aria-label": eh.intl.string(eh.t.cpT0Cq),
                                              onClick: O,
                                              className: tC.oX,
                                              children: (0, s.jsx)(j.XSmallIcon, { size: "md", color: "currentColor" }),
                                          }),
                                      ],
                                  }),
                                  (0, s.jsx)(_.Ip, { ref: p, className: tC.Pe, fade: !0, children: z }),
                              ],
                          }),
                  ],
              })
    );
}
function tU(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
    return (0, s.jsxs)("div", {
        className: tC.YL,
        children: [
            (0, s.jsx)(m.E, {
                color: "none",
                variant: "body-sm/semibold",
                lineClamp: 1,
                className: tC.Ld,
                children: e,
            }),
            t &&
                (0, s.jsx)(m.E, {
                    className: tC.$o,
                    color: "text-muted",
                    variant: "body-sm/normal",
                    children: eh.intl.string(eh.t["515vjG"]),
                }),
        ],
    });
}
