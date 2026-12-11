n.d(t, { A: () => R });
var l = n(477900),
    i = n(582128),
    r = n(503698),
    a = n.n(r),
    s = n(404144),
    o = n.n(s),
    u = n(494012),
    c = n(939249),
    d = n(481901),
    m = n(607470),
    f = n(394039),
    p = n(61491),
    h = n(97808),
    g = n(778712),
    A = n(339350),
    C = n(834730);
function x(e, t) {
    return t >= e.startSec && t < e.startSec + e.durationSec;
}
function E(e, t, n) {
    return (
        !x(t, n) ||
        (null != e &&
            !(e.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) &&
            !e.seeking &&
            0.35 >= Math.abs(e.currentTime - (n - t.startSec)))
    );
}
function v(e, t) {
    if (t < e.startSec) return e.startSec - t;
    let n = e.startSec + e.durationSec;
    return t >= n ? n - t : 0;
}
var _ = n(636107),
    T = n(146587),
    b = n(243189);
let y = i.memo(function (e) {
    let t,
        { source: n, masterSec: r, isPlaying: s, playbackRate: o, isGridView: c, onMediaElement: d, children: E } = e,
        y = i.useRef(null),
        [I, N] = i.useState(!1),
        S = x(n, r),
        j = r - n.startSec,
        R = r < n.startSec,
        O = Math.ceil(v(n, r)),
        M = (0, p.rB)(O),
        P = n.owner?.name ?? n.label ?? T.intl.string(_.default["6XuC8e"]),
        { ref: k, width: L, height: D } = (0, u.Ay)();
    (i.useEffect(() => {
        let e = y.current;
        if (null != e) {
            if (!S) return void e.pause();
            if (Math.abs(e.currentTime - j) > 0.35)
                try {
                    e.currentTime = j;
                } catch {}
            ((e.playbackRate = o), s ? e.play().catch(() => {}) : e.pause());
        }
    }, [S, j, s, o, I]),
        i.useEffect(() => (d?.(n.id, y.current), () => d?.(n.id, null)), [d, n.id]));
    let w = c && !S && 0 !== O;
    return (
        c && S
            ? (t = T.intl.formatToPlainString(_.default.zc1itm, { name: P }))
            : c && (t = T.intl.formatToPlainString(R ? _.default.dUPcpR : _.default.q8TlkE, { name: P, time: M })),
        (0, l.jsxs)("div", {
            className: b.Vs,
            role: c ? "group" : void 0,
            "aria-label": t,
            "data-testid": "discord-web-multi-video-player-grid-tile",
            children: [
                (0, l.jsxs)("div", {
                    ref: k,
                    className: a()(b.iH, { [b.om]: c }),
                    children: [
                        E ??
                            (0, l.jsx)(m.A, {
                                ref: y,
                                className: a()(b.cr, { [b.qb]: w }),
                                poster: (0, f.s)(n.poster, n, L, D),
                                preload: "auto",
                                playsInline: !0,
                                muted: !0,
                                crossOrigin: "anonymous",
                                disablePictureInPicture: !0,
                                src: n.url,
                                onLoadedMetadata: function () {
                                    N(!0);
                                },
                            }),
                        c &&
                            null != n.owner &&
                            (0, l.jsx)("div", {
                                className: b.cL,
                                children: (0, l.jsx)(h.eu, {
                                    src: n.owner.avatarUrl,
                                    size: (L ?? 0) > 300 ? g._3.SIZE_32 : g._3.SIZE_20,
                                    "aria-hidden": !0,
                                }),
                            }),
                    ],
                }),
                w &&
                    (0, l.jsxs)("div", {
                        className: b.rm,
                        "aria-hidden": !0,
                        children: [
                            (0, l.jsx)(A.HourglassIcon, { size: "xs", color: "currentColor" }),
                            (0, l.jsx)(C.E, { variant: "body-xs/medium", color: "none", children: M }),
                        ],
                    }),
            ],
        })
    );
});
var I = n(683063),
    N = n(599507);
let S = i.memo(function (e) {
    let { source: t, label: n, isActive: i, isOriginal: r, currentMasterTimeSec: s, onSelect: o } = e,
        d = t.owner?.name ?? n ?? T.intl.string(_.default["6XuC8e"]),
        m = x(t, s),
        { ref: C, width: E, height: b } = (0, u.Ay)(m, i, r);
    if (!m && !i && !r) {
        let e = (0, p.rB)(v(t, s));
        return (0, l.jsx)(I.u, {
            asset: (0, l.jsx)(A.HourglassIcon, { size: "xs" }),
            assetSize: 16,
            body: e,
            position: "left",
            ariaHidden: !0,
            children: (0, l.jsx)("div", {
                className: N.RG,
                "aria-label": T.intl.formatToPlainString(_.default.JFaxs2, { name: d, time: e }),
                "data-testid": "discord-web-multi-video-player-pov-out-of-range",
                children: (0, l.jsx)(h.eu, { src: t.owner?.avatarUrl, size: g._3.SIZE_32, "aria-hidden": !0 }),
            }),
        });
    }
    return (0, l.jsxs)(c.D, {
        className: a()(N.uF, { [N._]: i }),
        "aria-label": i
            ? T.intl.formatToPlainString(_.default["RSMzC/"], { name: d })
            : T.intl.formatToPlainString(_.default["4AH1Vb"], { name: d }),
        "aria-current": i,
        onClick: function (e) {
            (e.stopPropagation(), o(t));
        },
        "data-testid": "discord-web-multi-video-player-pov",
        children: [
            (0, l.jsx)("div", {
                className: a()(N.U8, { [N.ED]: i }),
                children:
                    null != t.poster &&
                    (0, l.jsx)("img", {
                        ref: C,
                        className: N.a1,
                        src: (0, f.s)(t.poster, t, E, b),
                        alt: "",
                        "aria-hidden": !0,
                    }),
            }),
            null != t.owner &&
                (0, l.jsx)("div", {
                    className: N.UH,
                    children: (0, l.jsx)(h.eu, { src: t.owner.avatarUrl, size: g._3.SIZE_16, "aria-hidden": !0 }),
                }),
        ],
    });
});
var j = n(340710);
function R(e) {
    let {
            ref: t,
            src: n,
            poster: r,
            className: s,
            onSourceError: p,
            isScrubbing: h,
            onTimeUpdate: g,
            onEnded: A,
            onLoadedMetadata: C,
            onError: v,
            onPlay: b,
            onPause: I,
            children: N,
            original: R,
            subSources: O,
            isGridView: M,
            setIsGridView: P,
            suppressSourceSelection: k = !1,
            ...L
        } = e,
        D = i.useRef(null),
        { ref: w, width: U, height: G } = (0, u.Ay)(),
        F = i.useCallback(
            (e) => {
                ((D.current = e), (w.current = e));
            },
            [w],
        ),
        [B, V] = i.useState(R.durationSec ?? 0),
        [H, W] = i.useState(R.id),
        [z, K] = i.useState(0),
        [Y, q] = i.useState(!1),
        [Q, X] = i.useState(1),
        {
            freezeCanvasRef: $,
            freezeObjectFit: Z,
            isFreezeFrameHidden: J,
            captureFreezeFrame: ee,
            releaseFreezeFrame: et,
        } = (function (e) {
            let [t, n] = i.useState("hidden"),
                [l, r] = i.useState("contain"),
                a = i.useRef(null),
                s = i.useCallback(() => {
                    let t = e.current,
                        l = a.current;
                    if (null == t || null == l || 0 === t.videoWidth) return;
                    let i = l.getContext("2d");
                    if (null != i) {
                        ((l.width = t.videoWidth), (l.height = t.videoHeight));
                        try {
                            i.drawImage(t, 0, 0);
                        } catch {
                            return;
                        }
                        (r(window.getComputedStyle(t).objectFit), n("holding"));
                    }
                }, [e]),
                o = i.useCallback(() => {
                    n((e) => ("holding" === e ? "releasing" : e));
                }, []);
            return (
                i.useEffect(() => {
                    if ("releasing" !== t) return;
                    let l = e.current,
                        i = !1;
                    function r() {
                        i || ((i = !0), n("hidden"));
                    }
                    let a = setTimeout(r, 1500 * (null != l));
                    if (null == l)
                        return () => {
                            ((i = !0), clearTimeout(a));
                        };
                    if ("function" == typeof l.requestVideoFrameCallback) {
                        let e = l.requestVideoFrameCallback(r);
                        return () => {
                            ((i = !0), clearTimeout(a), l.cancelVideoFrameCallback(e));
                        };
                    }
                    return (
                        l.addEventListener("seeked", r),
                        () => {
                            ((i = !0), clearTimeout(a), l.removeEventListener("seeked", r));
                        }
                    );
                }, [t, e]),
                {
                    freezeCanvasRef: a,
                    freezeObjectFit: l,
                    isFreezeFrameHidden: "hidden" === t,
                    captureFreezeFrame: s,
                    releaseFreezeFrame: o,
                }
            );
        })(D),
        en = i.useMemo(() => [{ ...R, startSec: 0, durationSec: B }, ...O], [R, O, B]),
        el = en.find((e) => e.id === H) ?? en[0],
        {
            registerFollowerElement: ei,
            isGateRaised: er,
            raiseSyncGate: ea,
            clearSyncGate: es,
            handleDriverPlay: eo,
            handleDriverPause: eu,
        } = (function (e) {
            let { elementRef: t, sources: n, activeSourceId: l, isGridView: r } = e,
                [a, s] = i.useState(null),
                o = i.useRef(null),
                u = i.useRef(new Map()),
                c = i.useRef(!1),
                d = i.useCallback((e, t) => {
                    null == t ? u.current.delete(e) : u.current.set(e, t);
                }, []),
                m = i.useCallback((e) => (e.id === l ? t.current : (u.current.get(e.id) ?? null)), [l, t]),
                f = i.useRef({ sources: n, isGridView: r, getSourceElement: m });
            i.useLayoutEffect(() => {
                f.current = { sources: n, isGridView: r, getSourceElement: m };
            });
            let p = i.useCallback(() => null != o.current, []),
                h = i.useCallback(
                    function (e) {
                        let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : f.current.isGridView,
                            l = t.current;
                        if (null == l || l.paused || !n) return;
                        let { sources: i, getSourceElement: r } = f.current;
                        i.every((t) => E(r(t), t, e)) ||
                            ((c.current = !0), (o.current = e), l.pause(), l.dispatchEvent(new Event("waiting")), s(e));
                    },
                    [t],
                ),
                g = i.useCallback(
                    (e) => {
                        ((o.current = null), s(null));
                        let n = t.current;
                        null == n ||
                            (n.dispatchEvent(new Event("canplay")),
                            e &&
                                ((c.current = !0),
                                n.play().catch(() => {
                                    c.current = !1;
                                })));
                    },
                    [t],
                ),
                A = i.useCallback(
                    (e) => {
                        if (c.current) {
                            c.current = !1;
                            return;
                        }
                        h(e);
                    },
                    [h],
                ),
                C = i.useCallback(() => {
                    if (c.current) {
                        c.current = !1;
                        return;
                    }
                    null != o.current && g(!1);
                }, [g]);
            return (
                i.useEffect(() => {
                    if (null == a) return;
                    let e = n.map(m).filter((e) => null != e);
                    function t() {
                        n.every((e) => E(m(e), e, a)) && g(!0);
                    }
                    let l = setTimeout(() => g(!0), 2500);
                    return (
                        e.forEach((e) => {
                            (e.addEventListener("canplay", t),
                                e.addEventListener("canplaythrough", t),
                                e.addEventListener("seeked", t));
                        }),
                        t(),
                        () => {
                            (clearTimeout(l),
                                e.forEach((e) => {
                                    (e.removeEventListener("canplay", t),
                                        e.removeEventListener("canplaythrough", t),
                                        e.removeEventListener("seeked", t));
                                }));
                        }
                    );
                }, [a, n, m, g]),
                {
                    registerFollowerElement: d,
                    isGateRaised: p,
                    raiseSyncGate: h,
                    clearSyncGate: g,
                    handleDriverPlay: A,
                    handleDriverPause: C,
                }
            );
        })({ elementRef: D, sources: en, activeSourceId: el.id, isGridView: M }),
        ec = i.useRef(null),
        ed = i.useRef(null),
        em = i.useRef(R.id),
        ef = i.useRef(!1),
        ep = i.useRef(null),
        eh = i.useRef(null);
    function eg() {
        null != eh.current &&
            (clearTimeout(eh.current), (eh.current = null), D.current?.dispatchEvent(new Event("canplay")));
    }
    function eA() {
        let e = ep.current;
        null != e && ((ep.current = null), eg(), eC(e.sourceId, e.masterSec));
    }
    function eC(e, t) {
        let n = en.find((t) => t.id === e);
        if (null == n) return;
        if (n.id === R.id) ((ep.current = null), eg());
        else if (!ef.current) {
            let e;
            ((ep.current = { sourceId: n.id, masterSec: t }),
                null == eh.current &&
                    null != (e = D.current) &&
                    (e.dispatchEvent(new Event("waiting")),
                    (e.preload = "metadata"),
                    e.load(),
                    (eh.current = setTimeout(() => {
                        ((ef.current = !0), eE.current.applyDeferredSwitch());
                    }, 5e3))));
            return;
        }
        let l = o()(t, 0, eE.current.masterDurationSec),
            i = D.current;
        if (n.id === eE.current.activeSource.id) {
            ((ed.current = null), null != i && (i.currentTime = l - n.startSec));
            return;
        }
        (ee(),
            (ec.current = {
                localSeekSec: o()(l - n.startSec, 0, n.durationSec),
                resumePlayback: null != i && !i.paused,
                playbackRate: i?.playbackRate ?? 1,
            }),
            (ed.current = l),
            (eE.current = { ...eE.current, activeSource: n }),
            W(n.id),
            K(l));
    }
    function ex(e) {
        eC(R.id, e);
    }
    let eE = i.useRef({
        activeSource: el,
        masterDurationSec: B,
        isScrubbing: h,
        revertToOriginal: ex,
        applyDeferredSwitch: eA,
    });
    i.useLayoutEffect(() => {
        eE.current = {
            ...eE.current,
            activeSource: el,
            masterDurationSec: B,
            isScrubbing: h,
            revertToOriginal: ex,
            applyDeferredSwitch: eA,
        };
    });
    let ev = i.useRef(null);
    (i.useLayoutEffect(
        () => (
            (ev.current ??= (function (e) {
                let t = null;
                function n() {
                    let n = e.getElement();
                    return (null != n && (t = n), t);
                }
                return new Proxy(
                    {},
                    {
                        get(t, l) {
                            let i = n();
                            switch (l) {
                                case "domNode":
                                    return e.getElement();
                                case "currentTime":
                                    return e.getCurrentTimeSec();
                                case "duration":
                                    return e.getDurationSec();
                                case "buffered":
                                    var r, a;
                                    return (
                                        (r = i?.buffered),
                                        (a = e.getActiveStartSec()),
                                        {
                                            length: r?.length ?? 0,
                                            start: (e) => (r?.start(e) ?? 0) + a,
                                            end: (e) => (r?.end(e) ?? 0) + a,
                                        }
                                    );
                            }
                            if (null == i) return;
                            let s = Reflect.get(i, l);
                            return "function" == typeof s ? s.bind(i) : s;
                        },
                        set(t, l, i) {
                            if ("currentTime" === l) return (e.seekTo(i), !0);
                            let r = n();
                            return (null != r && Reflect.set(r, l, i), !0);
                        },
                        has(e, t) {
                            let l = n();
                            return null != l && Reflect.has(l, t);
                        },
                    },
                );
            })({
                getElement: () => D.current,
                getDurationSec: () => eE.current.masterDurationSec,
                getActiveStartSec: () => eE.current.activeSource.startSec,
                getCurrentTimeSec: () => {
                    let e = ed.current;
                    return null != e
                        ? e
                        : Math.max(0, eE.current.activeSource.startSec + (D.current?.currentTime ?? 0));
                },
                seekTo: (e) => {
                    let t = o()(e, 0, eE.current.masterDurationSec);
                    if ((K(t), x(eE.current.activeSource, t))) {
                        ed.current = null;
                        let e = D.current;
                        (null != e && (e.currentTime = t - eE.current.activeSource.startSec),
                            eE.current.isScrubbing || ea(t));
                        return;
                    }
                    ((ed.current = t), eE.current.isScrubbing || eE.current.revertToOriginal(t));
                },
            })),
            t(ev.current),
            () => {
                t(null);
            }
        ),
        [t, ea],
    ),
        i.useEffect(
            () => () => {
                null != eh.current && clearTimeout(eh.current);
            },
            [],
        ));
    let e_ = i.useRef(H);
    function eT(e) {
        e.id !== el.id && eC(e.id, z);
    }
    function eb(e) {
        er() || L.onCanPlay?.(e);
    }
    (i.useEffect(() => {
        e_.current !== H && ((e_.current = H), D.current?.load());
    }, [H]),
        i.useEffect(() => {
            if (h) return;
            let e = ed.current;
            null == e || null != ec.current || x(eE.current.activeSource, e) || eE.current.revertToOriginal(e);
        }, [h]));
    let ey = !x(el, z);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsxs)(c.D, {
                onClick: L.onClick ?? void 0,
                className: a()(j.dw, { [j.x2]: M }),
                children: [
                    (0, l.jsxs)(y, {
                        source: el,
                        masterSec: z,
                        isPlaying: Y,
                        playbackRate: Q,
                        isGridView: M,
                        children: [
                            (0, l.jsxs)(m.A, {
                                ...L,
                                ref: F,
                                className: a()(s, { [j._b]: ey, [j.l3]: M }),
                                poster: (0, f.s)(el.poster ?? r, el, U, G),
                                onCanPlay: eb,
                                onCanPlayThrough: eb,
                                onTimeUpdate: function (e) {
                                    let t = D.current;
                                    if (null != t && null == ec.current && null == ed.current) {
                                        X(t.playbackRate);
                                        let e = Math.max(0, el.startSec + t.currentTime);
                                        (K(e), el.id !== R.id && e >= el.startSec + el.durationSec - 0.12 && ex(e));
                                    }
                                    g?.(e);
                                },
                                onEnded: function (e) {
                                    el.id !== R.id ? ex(el.startSec + el.durationSec) : A?.(e);
                                },
                                onLoadedMetadata: function (e) {
                                    let t = D.current,
                                        n = ec.current;
                                    if (
                                        (H === R.id &&
                                            null != t &&
                                            ((ef.current = !0),
                                            Number.isFinite(t.duration) &&
                                                (V(t.duration),
                                                (eE.current = { ...eE.current, masterDurationSec: t.duration }))),
                                        null == n)
                                    ) {
                                        (C?.(e), eA());
                                        return;
                                    }
                                    if (((ec.current = null), null != t)) {
                                        t.playbackRate = n.playbackRate;
                                        try {
                                            t.currentTime = n.localSeekSec;
                                        } catch {}
                                        n.resumePlayback && t.play().catch(() => {});
                                    }
                                    ((ed.current = null), et());
                                },
                                onError: function (e) {
                                    el.id !== R.id ? ex(el.startSec + (D.current?.currentTime ?? 0)) : v?.(e);
                                },
                                onPlay: function (e) {
                                    (q(!0), eo(z), b?.(e));
                                },
                                onPause: function (e) {
                                    (q(!1), eu(), I?.(e));
                                },
                                children: [N, (0, l.jsx)("source", { onError: p, src: el.url })],
                            }),
                            (0, l.jsx)("canvas", {
                                ref: $,
                                className: j.bQ,
                                style: { objectFit: Z },
                                hidden: J,
                                "aria-hidden": !0,
                            }),
                        ],
                    }),
                    M &&
                        O.map((e) =>
                            (0, l.jsx)(
                                y,
                                {
                                    source: e,
                                    masterSec: z,
                                    isPlaying: Y,
                                    playbackRate: Q,
                                    isGridView: !0,
                                    onMediaElement: ei,
                                },
                                e.id,
                            ),
                        ),
                ],
            }),
            en.length > 1 &&
                !k &&
                (0, l.jsxs)("div", {
                    className: j.c2,
                    "data-testid": "discord-web-multi-video-player-povs",
                    children: [
                        !M &&
                            en.map((e) =>
                                (0, l.jsx)(
                                    S,
                                    {
                                        source: e,
                                        label:
                                            e.id === R.id ? (e.label ?? T.intl.string(_.default["9tdsDk"])) : e.label,
                                        isActive: e.id === el.id,
                                        isOriginal: e.id === R.id,
                                        currentMasterTimeSec: z,
                                        onSelect: eT,
                                    },
                                    e.id,
                                ),
                            ),
                        (0, l.jsx)(c.D, {
                            className: j.LI,
                            "aria-label": T.intl.string(_.default.lykjkX),
                            "aria-pressed": !1,
                            onClick: function (e) {
                                if ((e.stopPropagation(), M)) {
                                    (er() && es(!0), P(!1));
                                    let e = en.find((e) => e.id === em.current);
                                    eC(null != e && x(e, z) ? e.id : R.id, z);
                                    return;
                                }
                                ((em.current = el.id), P(!0), ea(z, !0), eC(R.id, z));
                            },
                            "data-testid": "discord-web-multi-video-player-grid-toggle",
                            children: (0, l.jsx)(d.GridSquareIcon, { size: "xs", color: "currentColor" }),
                        }),
                    ],
                }),
        ],
    });
}
