l.d(t, { u: () => tW });
var n = l(477900),
    i = l(855986),
    a = l(587895),
    s = l(582128),
    r = l(834730),
    d = l(939249),
    c = l(43990),
    o = l(429913),
    u = l(38145),
    g = l(100663),
    m = l(46653),
    x = l(416733),
    f = l(881116),
    I = l(260498),
    h = l(95264),
    p = l(872587),
    j = l(325137),
    E = l(964349),
    A = l(258576),
    b = l(792996),
    C = l(870771);
let v = C.HL;
function N(e) {
    let { user: t, applicationId: l, guildId: a } = e,
        v = (0, i.bG)([m.default], () => m.default.getId() === t.id, [t.id]),
        N = (0, o.h)(l) ?? null,
        w = N?.conjureProjectId ?? null,
        T = (0, j.A)(null, "ConjureProfileWidgetAttribution", !v && null != w),
        { creator: S, isSettled: y } = (0, x.A)(T ? N : null, null, T),
        _ = (0, i.bG)(
            [I.Ay],
            () => {
                let e = T && null != w ? I.Ay.getProject(w) : null;
                return null != e && (0, I.H_)(e) ? e : null;
            },
            [T, w],
        ),
        R = s.useCallback(() => {
            null != S && ((0, u.M)(), (0, g.openUserProfileModal)({ userId: S.id, guildId: a }));
        }, [S, a]),
        k = s.useCallback(() => {
            null != _ && ((0, u.M)(), (0, h.A)(_, a));
        }, [_, a]),
        P = s.useCallback(() => {
            (0, u.H)(() => (0, p.A)(null));
        }, []);
    if (!T) return null;
    let L = null != S ? (0, n.jsx)(f.A, { creator: S, guildId: a, color: "text-subtle" }) : null;
    return (0, n.jsxs)("div", {
        className: C.qr,
        children: [
            (0, n.jsx)("div", {
                className: C.V2,
                children: (0, n.jsx)("div", {
                    className: C.xL,
                    children:
                        null == S
                            ? y
                                ? (0, n.jsx)(r.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      lineClamp: 1,
                                      children: b.intl.string(A.default.BUJbp3),
                                  })
                                : null
                            : S.id === t.id
                              ? (0, n.jsx)("div", { className: C.RM, children: L })
                              : (0, n.jsx)(d.D, { className: C.Dw, onClick: R, children: L }),
                }),
            }),
            (0, n.jsxs)("div", {
                className: C.o1,
                children: [
                    null != _
                        ? (0, n.jsx)(c.$, {
                              variant: "primary",
                              size: "sm",
                              text: b.intl.string(A.default.XWgAfc),
                              onClick: k,
                          })
                        : null,
                    (0, n.jsx)(E.A, { text: b.intl.string(A.default.ewjRj6), variant: "secondary", onClick: P }),
                ],
            }),
        ],
    });
}
var w = l(633075),
    T = l(424595),
    S = l(289173),
    y = l(591410),
    _ = l(172218),
    R = l(540185),
    k = l(192308),
    P = l(866665),
    L = l(408278),
    D = l(499373),
    O = l(775602),
    G = l(793574),
    M = l(734066),
    F = l(419490),
    U = l(682176),
    X = l(454908),
    H = l(183555),
    V = l(735321),
    K = l(851767);
function W(e) {
    return (0, i.bG)(
        [m.default, K.A],
        () => (K.A.getUserProfile(m.default.getId())?.widgets ?? []).some((t) => t.type === e),
        [e],
    );
}
var B = l(403777),
    Y = l(40989),
    z = l(765178),
    q = l(789645);
(l(323874), l(14289), l(35956));
var Q = l(858899),
    J = l(762555),
    $ = l(341923),
    Z = l(627894),
    ee = l(956050),
    et = l(132319),
    el = l(311043),
    en = l(195880),
    ei = l(958805),
    ea = l(219222),
    es = l(288366),
    er = l(518477),
    ed = l(696016);
function ec(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        { trackUserProfileEditAction: a } = (0, H.NJ)(),
        s = b.intl.string(b.t["4z6ldH"]);
    return (0, n.jsx)("div", {
        className: i,
        children: (0, n.jsx)(P.m, {
            text: s,
            ariaHidden: !0,
            children: (0, n.jsx)(L.K, {
                "aria-label": s,
                icon: q.XSmallIcon,
                size: "sm",
                variant: "overlay-secondary",
                onClick: function () {
                    ((0, ea._V)(t),
                        (0, V.mC)(t),
                        z.O.announce(b.intl.string(b.t.VCQXvr)),
                        a({ action: "CLIP_UPLOAD_CANCELED", widgetEdited: R.x.CLIPS_GALLERY, gameId: l }));
                },
            }),
        }),
    });
}
l(600253);
var eo = l(741934),
    eu = l(503698),
    eg = l.n(eu),
    em = l(3026),
    ex = l(34011),
    ef = l(22231),
    eI = l(404760),
    eh = l(936026);
function ep(e) {
    let { value: t, isPlaceholder: l = !1 } = e;
    return (0, n.jsx)(r.E, {
        variant: "body-sm/medium",
        color: "text-overlay-light",
        className: eg()(eh.Qw, { [eh.qf]: l }),
        children: (0, n.jsx)(em.A, { children: t }),
    });
}
function ej(e) {
    let { clipId: t, title: l, onEditingChange: i } = e,
        { trackUserProfileEditAction: a } = (0, H.NJ)(),
        r = s.useCallback(
            (e) => {
                let n = e.trim();
                n !== l.trim() &&
                    ((0, V.mI)(t, n),
                    a({ action: "CLIP_TITLE_EDITED", widgetEdited: R.x.CLIPS_GALLERY, numCharacters: n.length }));
            },
            [t, l, a],
        ),
        d = b.intl.string(b.t["2gwc+H"]);
    return (
        s.useEffect(() => (i(!1), () => i(!1)), [i]),
        (0, n.jsx)("div", {
            className: eg()(eI.kL, eI.oE, eh.ZZ),
            children: (0, n.jsx)(ex.w, {
                value: l,
                onCommit: r,
                onFocus: () => i(!0),
                onBlur: () => i(!1),
                autoComplete: "off",
                defaultDirty: !0,
                hideLabel: !0,
                paddingBlock: "md",
                paddingInline: "sm",
                scrollIntoViewOnFocus: !0,
                preview: (0, n.jsxs)("span", {
                    className: eg()(eh.$, eh.TG),
                    children: [
                        (0, n.jsx)(ef.PencilIcon, { size: "xxs", color: "currentColor", className: eh.wz }),
                        "" === l.trim()
                            ? (0, n.jsx)(ep, { value: d, isPlaceholder: !0 })
                            : (0, n.jsx)(ep, { value: l }),
                    ],
                }),
                placeholder: d,
                label: b.intl.string(b.t.PDnM11),
                maxLength: 200,
            }),
        })
    );
}
function eE(e) {
    let { clipId: t, title: l, allowEditing: i, onEditingChange: a } = e,
        s = null != l && "" !== l.trim();
    return i || s
        ? i
            ? (0, n.jsx)(ej, { clipId: t, title: l ?? "", onEditingChange: a })
            : (0, n.jsx)("span", { className: eh.$, children: (0, n.jsx)(ep, { value: l ?? "" }) })
        : null;
}
var eA = l(663341),
    eb = l(451395),
    eC = l(823016),
    ev = l(241326);
function eN(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        { trackUserProfileEditAction: a } = (0, H.NJ)(),
        s = b.intl.string(b.t.ib6Mgx);
    return (0, n.jsx)("div", {
        className: i,
        children: (0, n.jsx)(P.m, {
            text: s,
            ariaHidden: !0,
            children: (0, n.jsx)(L.K, {
                "aria-label": s,
                icon: ev.TrashIcon,
                size: "sm",
                variant: "overlay-secondary",
                onClick: function () {
                    ((0, V.mC)(t),
                        z.O.announce(b.intl.string(b.t.zyPNb3)),
                        a({ action: "CLIP_REMOVED", widgetEdited: R.x.CLIPS_GALLERY, gameId: l }));
                },
            }),
        }),
    });
}
var ew = l(233002);
function eT(e) {
    let { item: t, index: l, isSelected: i, onSelect: a, allowEditing: r } = e,
        { registerDragHandleRef: c, manageFocusOnReorder: o } = (0, eC.r)(),
        { trackUserProfileEditAction: u } = (0, H.NJ)(),
        g = s.useRef(null),
        m = s.useCallback(
            (e, t) => {
                e !== t && ((0, V.N5)(e, t), u({ action: "CLIP_REORDERED", widgetEdited: R.x.CLIPS_GALLERY }));
            },
            [u],
        ),
        x = r && ("saved" === t.status || "pending" === t.status),
        f = r && "uploading" === t.status,
        I = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(d.D, {
                    className: eg()(ew.Vs, { [ew.wH]: i }),
                    "aria-pressed": i,
                    "aria-label": b.intl.formatToPlainString(b.t.zrtAwA, { clipNumber: l + 1 }),
                    onClick: () => a(t.key),
                    children: (0, n.jsx)(eo.A, { item: t, ringSize: "sm", className: ew.nC }),
                }),
                x &&
                    (0, n.jsxs)(n.Fragment, {
                        children: [
                            (0, n.jsx)(eb.jV, { buttonRef: c(t.key), className: ew.BU }),
                            (0, n.jsx)(eN, { widgetClipId: t.key, gameId: t.gameId, className: ew.nM }),
                        ],
                    }),
                f && (0, n.jsx)(ec, { widgetClipId: t.key, gameId: t.gameId, className: ew.nM }),
            ],
        });
    return (0, n.jsx)("li", {
        ref: g,
        className: ew.NI,
        children: x
            ? (0, n.jsx)(eb.mG, {
                  index: l,
                  itemId: t.key,
                  listType: R.x.CLIPS_GALLERY,
                  itemType: "WIDGET_CLIP",
                  itemPreviewProps: { item: t, getWidth: () => g.current?.offsetWidth },
                  "aria-label": b.intl.formatToPlainString(b.t.P9nKjJ, { positionNumber: l + 1 }),
                  onReorder: m,
                  onEnd: () => o(t.key),
                  className: ew.oE,
                  dropBeforeClassName: ew.A,
                  dropAfterClassName: ew.Ze,
                  draggingClassName: ew.Id,
                  children: I,
              })
            : I,
    });
}
function eS(e) {
    let { items: t, selectedKey: l, onSelect: i, onAddClip: a, allowEditing: s = !1 } = e,
        r = Math.max(0, 4 - t.length),
        c = (0, n.jsxs)("ul", {
            className: ew.Xm,
            style: { "--custom-clips-filmstrip-slots": 4 },
            children: [
                t.map((e, t) =>
                    (0, n.jsx)(eT, { item: e, index: t, isSelected: e.key === l, onSelect: i, allowEditing: s }, e.key),
                ),
                null != a &&
                    Array.from({ length: r }, (e, t) =>
                        (0, n.jsx)(
                            "li",
                            {
                                className: ew.NI,
                                children: (0, n.jsx)(d.D, {
                                    className: ew.Yn,
                                    "aria-label": b.intl.string(b.t.rI0i0a),
                                    onClick: a,
                                    children: (0, n.jsx)(eA.PlusLargeIcon, { size: "sm", color: "currentColor" }),
                                }),
                            },
                            `empty-${t}`,
                        ),
                    ),
            ],
        });
    return s ? (0, n.jsx)(eC.B, { emptyListFallbackRef: null, children: c }) : c;
}
var ey = l(729475),
    e_ = l(358618),
    eR = l(983851);
function ek(e) {
    let { isMuted: t, onToggleMuted: l, onFullscreen: i } = e,
        a = b.intl.string(b.t.dcl9MQ),
        s = b.intl.string(t ? b.t.YqAjXy : b.t.w4m945);
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsx)(P.m, {
                text: a,
                ariaHidden: !0,
                children: (0, n.jsx)(L.K, {
                    "aria-label": a,
                    icon: ey.FullscreenEnterIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: i,
                }),
            }),
            (0, n.jsx)(P.m, {
                text: s,
                ariaHidden: !0,
                children: (0, n.jsx)(L.K, {
                    "aria-label": s,
                    icon: t ? e_.VoiceXIcon : eR.VoiceNormalIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: l,
                }),
            }),
        ],
    });
}
var eP = l(798108),
    eL = l(224360),
    eD = l(335978);
function eO(e) {
    let { clip: t, onAddClip: l } = e,
        i = b.intl.formatToPlainString(b.t.gPRdVj, { clipName: t.name ?? t.applicationName }),
        a = s.useCallback(() => l(t), [t, l]);
    return (0, n.jsx)(P.m, {
        text: i,
        ariaHidden: !0,
        children: (0, n.jsxs)(d.D, {
            className: eD.Vs,
            "aria-label": i,
            onClick: a,
            children: [
                (0, n.jsx)("img", { src: t.thumbnail, alt: "", className: eD.xn, loading: "lazy" }),
                (0, n.jsx)(eA.PlusLargeIcon, { size: "sm", color: "currentColor", className: eD.Xv }),
            ],
        }),
    });
}
function eG(e) {
    let { clips: t, onAddClip: l, ...i } = e;
    return (0, n.jsx)(eL.A, {
        ...i,
        children: (0, n.jsx)("ul", {
            className: eD.p_,
            children: t.map((e) =>
                (0, n.jsx)("li", { className: eD.NI, children: (0, n.jsx)(eO, { clip: e, onAddClip: l }) }, e.id),
            ),
        }),
    });
}
var eM = l(769015),
    eF = l(409626),
    eU = l(692969),
    eX = l(202163),
    eH = l(207803),
    eV = l(485745),
    eK = l(308766);
function eW(e) {
    let { gameId: t, userId: l, className: i } = e,
        { gameRecord: a } = (0, eX.Ay)(t),
        r = (0, eV.A)(),
        c = (0, eU.A)({
            location: "WidgetClipGameIcon",
            applicationId: t,
            source: eF.GameProfileSources.UserProfile,
            sourceUserId: l,
        }),
        o = s.useCallback(
            (e) => {
                if (r) {
                    (e.preventDefault(), e.stopPropagation(), (0, eH.VQ)());
                    return;
                }
                c?.(e);
            },
            [r, c],
        ),
        u = a?.name;
    if (null == u) return null;
    let g = (0, n.jsx)(eM.A, { game: a, size: eM.M.XSMALL, allowUnknownGameIcon: !1 });
    return (0, n.jsx)(P.m, {
        text: u,
        ariaHidden: !0,
        children:
            null == c
                ? (0, n.jsx)(P.m, {
                      text: u,
                      ariaHidden: !0,
                      children: (0, n.jsx)("div", { className: i, children: g }),
                  })
                : (0, n.jsx)(d.D, {
                      className: eg()(eK.v, i),
                      "aria-label": b.intl.formatToPlainString(b.t["8QLQB+"], { gameName: u }),
                      onClick: o,
                      children: g,
                  }),
    });
}
var eB = l(558285),
    eY = l(608857),
    ez = l(409067),
    eq = l(716112);
let eQ = [];
function eJ(e) {
    let { onClick: t } = e,
        l = b.intl.string(b.t.rI0i0a);
    return (0, n.jsx)(P.m, {
        text: l,
        asContainer: !0,
        ariaHidden: !0,
        children: (0, n.jsx)(L.K, {
            variant: "secondary",
            size: "sm",
            icon: D.PlusMediumIcon,
            "aria-label": l,
            onClick: t,
        }),
    });
}
function e$() {
    return (0, n.jsx)("div", {
        className: eq.p$,
        children: (0, n.jsx)(r.E, {
            variant: "body-xs/normal",
            color: "text-subtle",
            children: b.intl.format(b.t.FEcbkU, { maxClips: 4 }),
        }),
    });
}
function eZ(e) {
    let t,
        a,
        r,
        { widget: c, user: o, allowEditing: u, disableInteraction: g, ...m } = e,
        [x, f] = s.useState(!1),
        [I, h] = s.useState(!1),
        [p, j] = s.useState(!0),
        E = (0, i.bG)([O.Ay], () => O.Ay.useReducedMotion),
        A = (0, _.K)(h, 0.5),
        [C, v] = s.useState(!1),
        N = s.useRef(void 0),
        w = (0, eY.A)(c),
        T =
            ((t = (0, i.yK)([F.Ay], () => Object.values(F.Ay.getClips()))),
            (a = (0, i.bG)([F.Ay], () => F.Ay.getSettings().showPovClipsInGallery)),
            (r = (0, i.yK)([el.A], () => t.map((e) => el.A.getGame(e.applicationId) ?? null), [t])),
            s.useMemo(() => {
                let e = new Set();
                for (let t of c.clips) null != t.localClipId && e.add(t.localClipId);
                return t
                    .filter((t, l) => !(e.has(t.id) || !(0, es.A)(t, r[l] ?? null) || (!a && (0, ez.kD)(t))))
                    .sort((e, t) => {
                        let l = !0 === e.isFavorite;
                        return l !== (!0 === t.isFavorite) ? (l ? -1 : 1) : t.createdAt - e.createdAt;
                    })
                    .slice(0, 3);
            }, [t, r, a, c.clips])),
        [S, y] = s.useState(null),
        P = w.find((e) => e.key === S) ?? w[0],
        L = (0, M.sw)(),
        { trackUserProfileAction: D, trackUserProfileEditAction: K } = (0, H.NJ)(),
        z = u && !0 !== g,
        q = 0 === w.length,
        eu = w.length >= 4,
        eg = z && L && !eu,
        em = z || w.length > 1,
        ex = (0, i.yK)(
            [F.Ay],
            () =>
                eg
                    ? (function (e) {
                          let t = new Set();
                          for (let l of Object.values(e)) null != l.applicationId && t.add(l.applicationId);
                          return [...t];
                      })(F.Ay.getClips())
                    : eQ,
            [eg],
        );
    (0, X.x)(ex);
    let [ef] = s.useState(() => T.length >= 3),
        [eI, eh] = s.useState(!1),
        ep = W(c.type),
        ej = eg && !ep && ef && !eI && T.length > 0,
        eA = s.useCallback(() => {
            (eh(!0), K({ action: "DISMISS_SUGGESTED_CLIPS", widgetEdited: R.x.CLIPS_GALLERY }));
        }, [K]),
        eb = s.useCallback(
            (e) => {
                (y(e), e !== P?.key && D({ action: "SELECT_CLIP", widgetType: R.x.CLIPS_GALLERY }));
            },
            [P?.key, D],
        ),
        eC = s.useMemo(() => (!0 === g ? [] : w.filter(eY.K)), [w, g]),
        ev = null != P ? eC.findIndex((e) => e.key === P.key) : -1,
        ew = s.useCallback(() => {
            ev < 0 ||
                (D({ action: "PRESS_PLAY_CLIP", widgetType: R.x.CLIPS_GALLERY }),
                (0, eB.A)({ clips: eC, startingIndex: ev }));
        }, [eC, ev, D]),
        eT = s.useCallback(() => {
            let e = !p;
            (j(e), D({ action: e ? "MUTE_CLIP_PREVIEW" : "UNMUTE_CLIP_PREVIEW", widgetType: R.x.CLIPS_GALLERY }));
        }, [p, D]),
        ey = s.useCallback(() => {
            if (ev < 0) return;
            let e = eC[(ev + 1) % eC.length];
            null != e && y(e.key);
        }, [eC, ev]),
        e_ = ev >= 0 && !E && I,
        eR = (e_ || x) && !C,
        eL = s.useCallback(() => {
            ev < 0 ||
                e_ ||
                (N.current = window.setTimeout(() => {
                    (f(!0), D({ action: "HOVER_PLAY_CLIP", widgetType: R.x.CLIPS_GALLERY }));
                }, 150));
        }, [e_, ev, D]),
        eD = s.useCallback(() => {
            (window.clearTimeout(N.current), f(!1));
        }, []);
    (s.useEffect(() => () => window.clearTimeout(N.current), []),
        s.useEffect(() => {
            (0, U.v)();
        }, []));
    let eO = s.useCallback(
            (e, t) => {
                let l = (function (e, t) {
                    let l;
                    if (null == e.applicationId)
                        return ((0, Q.P0)({ text: b.intl.string(b.t.xcLXWy), variant: "critical" }), null);
                    if (!(0, es.A)(e, el.A.getGame(e.applicationId) ?? null))
                        return ((0, Q.P0)({ text: b.intl.string(b.t.iufib1), variant: "critical" }), null);
                    let n = (0, en.m)();
                    if (
                        !(0, V.$C)({
                            status: "uploading",
                            id: n,
                            localClipId: e.id,
                            gameId: e.applicationId,
                            title: (0, et.l)(e),
                            thumbnail: e.thumbnail,
                            clipEventsTimeline:
                                (l = (0, J.lz)(e)?.filter((e) => null != e.game) ?? []).length > 0
                                    ? l.slice(0, 100)
                                    : void 0,
                        })
                    )
                        return null;
                    let i = new AbortController();
                    return (
                        (0, ea.yf)(n, i),
                        (async function (e, t, l, n, i) {
                            let { analyticsLocations: a, source: s, trackEditAction: r } = i,
                                d = "exporting";
                            try {
                                let i = await (0, Z.VO)(e, { analyticsLocations: a, watermark: (0, $.s)() });
                                if (n.signal.aborted || !(0, V.iu)(t)) return;
                                ((d = "uploading"),
                                    (async function (e, t) {
                                        let l = URL.createObjectURL(t);
                                        try {
                                            let t = await (0, ee.m)(l, 0);
                                            (0, V.QN)(e, t);
                                        } catch (e) {
                                            ed.GU.warn(
                                                `Clips gallery widget thumbnail refresh failed; keeping placeholder: ${e}`,
                                            );
                                        } finally {
                                            URL.revokeObjectURL(l);
                                        }
                                    })(t, i).catch(() => {}));
                                let c = new File([i], "clip.mp4", { type: "video/mp4" }),
                                    o = await ei.A.uploadWidgetClip(c, {
                                        onProgress: (e) => (0, ea.Fj)(t, e),
                                        signal: n.signal,
                                    });
                                if (!(0, V.WX)(t, o)) return;
                                r({
                                    action: s === er.IE.PICKER ? "CLIP_ADDED_FROM_PICKER" : "CLIP_ADDED_FROM_SUGGESTED",
                                    widgetEdited: R.x.CLIPS_GALLERY,
                                    gameId: l,
                                });
                            } catch (i) {
                                if (n.signal.aborted) return;
                                ((0, V.mC)(t),
                                    ed.GU.error("Failed to upload a clip for the clips gallery widget", i, {
                                        stage: d,
                                        clipType: e.type,
                                        crop: e.editMetadata?.crop,
                                        trackTypes: e.tracks?.map((e) => e.type),
                                    }),
                                    (0, Q.P0)({ text: b.intl.string(b.t.iufib1), variant: "critical" }),
                                    r({
                                        action: "exporting" === d ? "CLIP_EXPORT_FAILED" : "CLIP_UPLOAD_FAILED",
                                        widgetEdited: R.x.CLIPS_GALLERY,
                                        gameId: l,
                                    }));
                            } finally {
                                (0, ea.cG)(t);
                            }
                        })(e, n, e.applicationId, i, t),
                        n
                    );
                })(e, { analyticsLocations: [G.A.USER_PROFILE_MODAL_V2], source: t, trackEditAction: K });
                null != l && y(l);
            },
            [K],
        ),
        eM = s.useCallback((e) => eO(e, er.IE.SUGGESTED), [eO]),
        eF = s.useCallback(() => {
            var e;
            (K({ action: "PRESS_ADD_CLIP", widgetEdited: R.x.CLIPS_GALLERY }),
                (e = (e) => eO(e, er.IE.PICKER)),
                (0, k.mM)(
                    async () => {
                        let { default: t } = await Promise.all([
                            l.e(277162),
                            l.e(648715),
                            l.e(922095),
                            l.e(224529),
                            l.e(19385),
                            l.e(718955),
                            l.e(685611),
                            l.e(553829),
                            l.e(925044),
                            l.e(684439),
                            l.e(865257),
                            l.e(228767),
                            l.e(323079),
                            l.e(906887),
                            l.e(351598),
                            l.e(818499),
                            l.e(225084),
                            l.e(970846),
                            l.e(795807),
                            l.e(838090),
                            l.e(203930),
                            l.e(599201),
                            l.e(317225),
                            l.e(146733),
                            l.e(124060),
                            l.e(146566),
                            l.e(538887),
                            l.e(32661),
                            l.e(696123),
                            l.e(371482),
                            l.e(237834),
                            l.e(480436),
                            l.e(875842),
                            l.e(858337),
                            l.e(97210),
                            l.e(820683),
                            l.e(901922),
                            l.e(583518),
                            l.e(918024),
                            l.e(529570),
                            l.e(507406),
                            l.e(877745),
                            l.e(472627),
                            l.e(466147),
                            l.e(16954),
                            l.e(501962),
                            l.e(350681),
                            l.e(280559),
                            l.e(156132),
                            l.e(974049),
                            l.e(237715),
                            l.e(895008),
                            l.e(231782),
                            l.e(377683),
                            l.e(698101),
                            l.e(746623),
                            l.e(306270),
                            l.e(159776),
                            l.e(626750),
                            l.e(689160),
                            l.e(827037),
                            l.e(520342),
                            l.e(270933),
                            l.e(562434),
                        ]).then(l.bind(l, 219161));
                        return (l) => (0, n.jsx)(t, { ...l, onPick: e });
                    },
                    { modalKey: ed.nm },
                ));
        }, [eO, K]);
    return (0, n.jsx)(Y.A, {
        userId: o.id,
        widget: c,
        allowEditing: u,
        disableInteraction: g,
        headerTitle: (0, V.L)(c),
        headerSubtitle: z && !q ? b.intl.format(b.t.pb2Was, { numClips: 4 }) : void 0,
        headerActionButtons: eg && q ? [(0, n.jsx)(eJ, { onClick: eF }, "clips-gallery-add-clip")] : void 0,
        trailingContent:
            ej &&
            (0, n.jsx)("div", {
                className: eq.$k,
                children: (0, n.jsx)(eG, { clips: T, onAddClip: eM, onDismiss: eA }),
            }),
        ...m,
        children:
            null != P
                ? (0, n.jsxs)("div", {
                      className: eq.nV,
                      children: [
                          (0, n.jsxs)("div", {
                              ref: A,
                              className: eq.aM,
                              onMouseEnter: eL,
                              onMouseLeave: eD,
                              children: [
                                  (0, n.jsx)(eo.A, {
                                      item: P,
                                      ringSize: "lg",
                                      isPlaying: eR,
                                      isMuted: p,
                                      modalKey: (0, B.n1)(o.id, m.guildId),
                                      fit: "contain",
                                      onEnded: eC.length > 1 ? ey : void 0,
                                      className: eq.VH,
                                  }),
                                  ev >= 0 &&
                                      !C &&
                                      (0, n.jsx)(d.D, {
                                          className: eq.Hf,
                                          "aria-label": b.intl.string(b.t.CscLHM),
                                          onClick: ew,
                                      }),
                                  ("saved" === P.status || "pending" === P.status) &&
                                      (0, n.jsx)(eW, { gameId: P.gameId, userId: o.id, className: eq.AT }),
                                  z &&
                                      "uploading" === P.status &&
                                      (0, n.jsx)(ec, { widgetClipId: P.key, gameId: P.gameId, className: eq.MY }),
                                  z
                                      ? ("saved" === P.status || "pending" === P.status) &&
                                        (0, n.jsx)("div", {
                                            className: eq.nP,
                                            children: (0, n.jsx)(eN, { widgetClipId: P.key, gameId: P.gameId }),
                                        })
                                      : ev >= 0 &&
                                        (0, n.jsx)("div", {
                                            className: eq.nP,
                                            children: (0, n.jsx)(ek, {
                                                isMuted: p,
                                                onToggleMuted: eT,
                                                onFullscreen: ew,
                                            }),
                                        }),
                                  (0, n.jsx)(eP.A, {
                                      children:
                                          ("saved" === P.status || "pending" === P.status) &&
                                          (0, n.jsx)(eE, {
                                              clipId: P.key,
                                              title: P.title,
                                              allowEditing: z,
                                              onEditingChange: v,
                                          }),
                                  }),
                              ],
                          }),
                          em &&
                              (0, n.jsx)(eS, {
                                  items: w,
                                  selectedKey: P.key,
                                  onSelect: eb,
                                  onAddClip: eg ? eF : void 0,
                                  allowEditing: z,
                              }),
                      ],
                  })
                : (0, n.jsx)(e$, {}),
    });
}
var e0 = l(896170),
    e1 = l(265872),
    e8 = l(305866),
    e2 = l(873200),
    e5 = l(778747),
    e6 = l(321108),
    e7 = l(106191),
    e9 = l(404277),
    e3 = l(939200),
    e4 = l(813832),
    te = l(67710);
function tt(e) {
    let { widgetType: t, widget: l, onAddGame: i, children: a, ...d } = e,
        c = s.useMemo(() => new Set(l.games.map((e) => e.gameId)), [l.games]),
        { trackUserProfileEditAction: o } = (0, H.NJ)(),
        [u, g] = s.useState(""),
        m = s.useRef(""),
        {
            options: x,
            matchSorterOptions: f,
            metadataByGameId: I,
            onSelect: h,
            endSession: p,
        } = (0, e3.R)({ surface: e5.K.PROFILE_WIDGET, query: u }),
        j = u.trim().length > 0,
        { gameIds: E, onAddGame: A } = (0, e4.S)(t),
        C = (0, e6.A)(E),
        v = s.useCallback(
            (e) => {
                (h(e),
                    (0, V.ew)({ widgetType: t, game: { gameId: e } }),
                    z.O.announce(b.intl.string(b.t.q0U3DE)),
                    o({ action: "GAME_ADDED", gameId: e, widgetEdited: t }),
                    E.includes(e) && A(e),
                    i?.());
            },
            [t, o, i, E, A, h],
        ),
        N = s.useMemo(() => {
            let e = new Map(
                x.map((e) => [
                    String(e.value),
                    { id: String(e.value), value: String(e.value), label: e.label, disabled: c.has(e.value) },
                ]),
            );
            if (j) return [...e.values()];
            let t = C.filter((e) => !c.has(e.id) && (0, V.XX)(e)).map((e) => ({
                    id: String(e.id),
                    value: String(e.id),
                    label: e.name,
                    disabled: !1,
                })),
                l = new Set(t.map((e) => e.id)),
                n = [...e.values()].filter((e) => !l.has(e.id));
            return [...t, ...n];
        }, [x, c, C, j]),
        w = s.useMemo(() => {
            let e = new Map(I);
            for (let t of C) e.set(t.id, { icon: t.media?.icon, platformAvailability: t.platformAvailability });
            return e;
        }, [I, C]),
        T = s.useCallback(
            (e) => {
                let t = e.value,
                    l = null != t ? w.get(t) : void 0;
                return (0, n.jsxs)("div", {
                    className: te.mN,
                    children: [
                        null != t &&
                            (0, n.jsx)(e7.A, {
                                game: { id: t, icon: l?.icon },
                                iconClassName: te.DG,
                                withBackground: !0,
                            }),
                        (0, n.jsx)(r.E, {
                            variant: "body-md/medium",
                            color: "currentColor",
                            lineClamp: 1,
                            className: te.EF,
                            children: e.label,
                        }),
                        (0, n.jsx)(e9.A, { platforms: l?.platformAvailability }),
                    ],
                });
            },
            [w],
        ),
        S = s.useCallback((e) => e, []),
        y = s.useMemo(() => ({ ...f, threshold: e0.Ht.rankings.CONTAINS, keys: ["label"] }), [f]),
        _ = s.useCallback((e) => (j || "" === e.trim() ? N.length : (0, e0.Ht)(N, e, y).length), [j, N, y]),
        R = s.useCallback(
            (e) => {
                let l = e.target.value;
                ("" === u.trim() &&
                    "" !== l.trim() &&
                    o({
                        action: "GAME_SEARCH_SESSION_STARTED",
                        widgetEdited: t,
                        numCharacters: l.trim().length,
                        numResults: _(l),
                    }),
                    g(l),
                    (m.current = l));
            },
            [u, o, t, _],
        );
    return (0, n.jsx)(e1.Y, {
        ...d,
        onRequestOpen: () => {
            (o({ action: "PRESS_ADD_GAME", widgetEdited: t }), g(""), (m.current = ""));
        },
        onRequestClose: () => {
            (p(),
                o({
                    action: "GAME_SEARCH_SESSION_ENDED",
                    widgetEdited: t,
                    numCharacters: m.current.trim().length,
                    numResults: _(m.current),
                }));
        },
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, n.jsx)(e8.l, {
                className: te.C2,
                "aria-label": b.intl.string(b.t.uqw8wK),
                children: (0, n.jsxs)(e2.iS, {
                    selectionMode: "single",
                    value: null,
                    onSelectionChange: (e) => {
                        null != e && (v(e), t(), p());
                    },
                    options: N,
                    matchSorterOptions: y,
                    customMatchSorter: j ? S : void 0,
                    children: [
                        (0, n.jsx)(e2.a3, {
                            label: b.intl.string(b.t["5h0QOP"]),
                            hideLabel: !0,
                            placeholder: b.intl.string(b.t["5h0QOP"]),
                            autoFocus: !0,
                            onQueryChange: R,
                        }),
                        (0, n.jsx)(e2.X2, { maxVisibleItems: 7, renderListItem: T }),
                    ],
                }),
            });
        },
        children: (e) => a(e),
    });
}
function tl(e) {
    let { disabled: t, ...l } = e,
        i = s.useRef(null);
    return (0, n.jsx)(tt, {
        targetElementRef: i,
        position: "bottom",
        align: "center",
        ...l,
        children: (e) =>
            (0, n.jsx)(P.m, {
                text: b.intl.string(b.t.PYyENc),
                asContainer: !0,
                ariaHidden: !0,
                children: (0, n.jsx)(L.K, {
                    buttonRef: i,
                    variant: "secondary",
                    size: "sm",
                    icon: D.PlusMediumIcon,
                    "aria-label": b.intl.string(b.t.PYyENc),
                    disabled: t,
                    ...e,
                }),
            }),
    });
}
function tn(e) {
    let t = s.useRef(null);
    return (0, n.jsx)(tt, {
        targetElementRef: t,
        position: "right",
        align: "top",
        ...e,
        children: (e) =>
            (0, n.jsx)(d.D, {
                innerRef: t,
                className: te.cV,
                "aria-label": b.intl.string(b.t.PYyENc),
                ...e,
                children: (0, n.jsx)(eA.PlusLargeIcon, { color: "currentColor" }),
            }),
    });
}
var ti = l(61881);
let ta = s.createContext(null);
function ts(e) {
    let { widgetType: t, children: l } = e,
        a = (0, i.bG)([ti.A], () => {
            let e = ti.A.getPendingWidgets();
            if (null == e) return !1;
            let l = e.find((e) => e.type === t);
            if (null == l) return !1;
            let n = (0, V.cv)(t);
            return l.games.length > n;
        }),
        [r, d] = s.useState(a),
        c = s.useMemo(() => ({ expanded: r, setExpanded: d }), [r]);
    return (0, n.jsx)(ta.Provider, { value: c, children: l });
}
function tr() {
    let e = s.useContext(ta);
    if (null == e)
        throw Error("useGameWidgetExpandCollapse must be used within a GameWidgetExpandCollapseContextProvider");
    return e;
}
var td = l(67438);
function tc(e) {
    let { widget: t } = e,
        l = (0, V.cv)(t.type),
        i = 1 === l,
        a = i ? b.intl.string(b.t["3FdPBT"]) : b.intl.format(b.t.W8K2GH, { maxGames: l });
    return (0, n.jsxs)("div", {
        className: i ? td.O : td.k,
        children: [
            i && (0, n.jsx)(tn, { widget: t, widgetType: t.type }),
            (0, n.jsx)(r.E, { variant: "body-xs/normal", color: "text-subtle", children: a }),
        ],
    });
}
var to = l(683071),
    tu = l(312252);
function tg(e) {
    let { widgetType: t, gameCount: l } = e,
        i = (0, V.cv)(t);
    return l <= i
        ? null
        : (0, n.jsx)("div", {
              className: tu.l,
              children: (0, n.jsx)(to.w, {
                  type: "warning",
                  message: b.intl.formatToPlainString(b.t.Rv3wYq, { maxGames: i }),
                  role: "alert",
              }),
          });
}
var tm = l(958479),
    tx = l(192),
    tf = l(954165);
function tI(e) {
    let { onClick: t, expanded: l } = e;
    return (0, n.jsx)(d.D, {
        onClick: t,
        className: tf.x,
        "aria-expanded": l,
        children: (0, n.jsx)(r.E, {
            variant: "body-sm/medium",
            color: "none",
            children: l ? b.intl.string(b.t["6MwJo/"]) : b.intl.string(b.t.lBeKY2),
        }),
    });
}
var th = l(148420);
function tp(e) {
    let { games: t, user: l, widgetType: i, ...a } = e,
        { registerItemRef: s, manageFocusOnDelete: r } = (0, eC.r)();
    return (0, n.jsx)("ul", {
        className: th.h,
        children: t.map((e, t) =>
            (0, n.jsx)(
                "li",
                {
                    children: (0, n.jsx)(tm.A, {
                        index: t,
                        user: l,
                        game: e,
                        widgetType: i,
                        coverRef: s(e.gameId),
                        onRemoveGame: r,
                        ...a,
                    }),
                },
                e.gameId,
            ),
        ),
    });
}
function tj(e) {
    let { widgetType: t, allowEditing: l, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tx.r)(),
        r = s(t),
        { expanded: d, setExpanded: c } = tr(),
        o = d ? a : a.slice(0, 2),
        u = a.length > 2,
        g = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tp, { ...e, games: o }),
                u && (0, n.jsx)(tI, { expanded: d, onClick: () => c((e) => !e) }),
            ],
        });
    return l && !i
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(tg, { widgetType: t, gameCount: a.length }),
                  (0, n.jsx)(eC.B, { emptyListFallbackRef: r, children: g }),
              ],
          })
        : g;
}
function tE(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e;
    return (0, n.jsx)(Y.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            l.games.length > 0
                ? (0, n.jsx)(tj, {
                      user: t,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tc, { widget: l }),
    });
}
function tA(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e,
        c = l.games[0];
    return (0, n.jsx)(Y.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            null != c
                ? (0, n.jsx)(tm.A, {
                      user: t,
                      widgetType: l.type,
                      game: c,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tc, { widget: l }),
    });
}
var tb = l(793693);
function tC(e) {
    let { games: t, renderGame: l } = e;
    return (0, n.jsx)("ul", {
        className: tb.V,
        children: t.map((e, t) => (0, n.jsx)("li", { children: l(e, t) }, e.gameId)),
    });
}
var tv = l(675816),
    tN = l(201438),
    tw = l(10974),
    tT = l(858808),
    tS = l(365611),
    ty = l(900850);
function t_(e) {
    let { index: t, widgetType: l, game: i, coverImageUrl: a, iconImageUrl: r, gameName: d, children: c } = e,
        { manageFocusOnReorder: o } = (0, eC.r)(),
        u = s.useRef(null);
    return (0, n.jsx)(eb.mG, {
        index: t,
        itemId: i.gameId,
        listType: l,
        itemType: "GAME_COVER",
        itemPreviewProps: { imageSrc: a, iconSrc: r, gameName: d, getWidth: () => u.current?.offsetWidth },
        "aria-label": b.intl.formatToPlainString(b.t["0dR3gw"], { positionNumber: t + 1 }),
        onReorder: (e, t) => (0, V.Un)(l, e, t),
        onEnd: () => o(i.gameId),
        className: ty.kL,
        dropBeforeClassName: ty.A,
        dropAfterClassName: ty.Ze,
        draggingClassName: ty.Id,
        children: (0, n.jsx)("div", { ref: u, className: ty.An, children: c }),
    });
}
function tR(e) {
    let {
            game: t,
            userId: l,
            widgetType: i,
            allowEditing: a,
            disableInteraction: s = !1,
            index: r,
            onRemoveGame: d,
            coverRef: c,
        } = e,
        { coverImageUrl: o, iconImageUrl: u, gameName: g, isLoading: m } = (0, tN.A)(t.gameId),
        { registerDragHandleRef: x } = (0, eC.r)(),
        f = a && !s,
        { isDragging: I } = (0, tv.V)((e) => ({ isDragging: e.isDragging() }));
    function h() {
        return (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tw.A, {
                    imageSrc: o,
                    iconSrc: u,
                    gameName: g,
                    gameId: t.gameId,
                    userId: l,
                    disableInteraction: s,
                    className: (null == o && null == u) || s ? void 0 : tS.iL,
                    hideTooltip: I,
                    coverRef: c,
                }),
                f && (0, n.jsx)(eb.jV, { buttonRef: x(t.gameId), className: ty.BU }),
                f && (0, n.jsx)(tT.A, { game: t, widgetType: i, className: ty.vS, onRemove: () => d?.(t.gameId) }),
            ],
        });
    }
    return m
        ? (0, n.jsx)("div", { className: tS.mD })
        : f
          ? (0, n.jsx)(t_, {
                widgetType: i,
                index: r ?? 0,
                game: t,
                coverImageUrl: o,
                iconImageUrl: u,
                gameName: g,
                children: h(),
            })
          : (0, n.jsx)("div", { className: ty.kL, children: h() });
}
function tk(e) {
    let { games: t, userId: l, widgetType: i, allowEditing: a, disableInteraction: s } = e,
        { registerItemRef: r, manageFocusOnDelete: d } = (0, eC.r)();
    return (0, n.jsx)(tC, {
        games: t,
        renderGame: (e, t) =>
            (0, n.jsx)(tR, {
                index: t,
                game: e,
                userId: l,
                widgetType: i,
                allowEditing: a,
                disableInteraction: s,
                coverRef: r(e.gameId),
                onRemoveGame: d,
            }),
    });
}
function tP(e) {
    let { widgetType: t, allowEditing: l, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tx.r)(),
        r = s(t),
        { expanded: d, setExpanded: c } = tr(),
        o = d ? a : a.slice(0, 8),
        u = a.length > 8,
        g = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tk, { ...e, games: o }),
                u && (0, n.jsx)(tI, { expanded: d, onClick: () => c((e) => !e) }),
            ],
        });
    return l && !i
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(tg, { widgetType: t, gameCount: a.length }),
                  (0, n.jsx)(eC.B, { emptyListFallbackRef: r, children: g }),
              ],
          })
        : g;
}
function tL(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e;
    return (0, n.jsx)(Y.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            l.games.length > 0
                ? (0, n.jsx)(tP, {
                      userId: t.id,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tc, { widget: l }),
    });
}
function tD(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e;
    return (0, n.jsx)(Y.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            l.games.length > 0
                ? (0, n.jsx)(tP, {
                      userId: t.id,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tc, { widget: l }),
    });
}
var tO = l(646514),
    tG = l(875620);
function tM(e) {
    let { gameId: t, userId: l, onClick: a } = e,
        { coverImageUrl: s, iconImageUrl: r, gameName: c, isLoading: o } = (0, tN.A)(t),
        u = (0, i.bG)([ti.A], () => ti.A.suggestedFetchIsLoading),
        g = b.intl.formatToPlainString(b.t["3mb1s5"], { game: c });
    return o || u
        ? (0, n.jsx)("div", { className: tS.mD })
        : (0, n.jsx)(P.m, {
              text: g,
              ariaHidden: !0,
              children: (0, n.jsxs)(d.D, {
                  className: tG.c9,
                  onClick: a,
                  "aria-label": g,
                  children: [
                      (0, n.jsx)(tw.A, {
                          className: tG.Iv,
                          imageSrc: s,
                          iconSrc: r,
                          gameName: c,
                          gameId: t,
                          userId: l,
                          disableInteraction: !0,
                      }),
                      (0, n.jsx)(eA.PlusLargeIcon, { size: "md", className: tG.Xv, color: tO.A.colors.WHITE }),
                  ],
              }),
          });
}
function tF(e) {
    let { userId: t, widgetType: l, ...i } = e,
        { games: a, onAddGame: r } = (0, e4.S)(l),
        { setExpanded: d } = tr(),
        { trackUserProfileEditAction: c } = (0, H.NJ)(),
        o = s.useCallback(
            (e) => {
                (r(e),
                    d(!0),
                    (0, V.ew)({ widgetType: l, game: { gameId: e } }),
                    c({ action: "GAME_ADDED", gameId: e, widgetEdited: l }));
            },
            [r, l, c, d],
        );
    return (0, n.jsx)(eL.A, {
        ...i,
        children: (0, n.jsx)("ul", {
            className: tG.Vg,
            children: a.map((e) => {
                let { gameId: l } = e;
                return (0, n.jsx)("li", { children: (0, n.jsx)(tM, { onClick: () => o(l), userId: t, gameId: l }) }, l);
            }),
        }),
    });
}
var tU = l(870961);
function tX(e) {
    let { widget: t, ...l } = e;
    switch (t.type) {
        case R.x.FAVORITE_GAMES:
            return (0, n.jsx)(tA, { widget: t, ...l });
        case R.x.CURRENT_GAMES:
            return (0, n.jsx)(tE, { widget: t, ...l });
        case R.x.WANT_TO_PLAY_GAMES:
            return (0, n.jsx)(tD, { widget: t, ...l });
        case R.x.PLAYED_GAMES:
            return (0, n.jsx)(tL, { widget: t, ...l });
        default:
            return null;
    }
}
function tH(e) {
    let { widget: t, user: l, allowEditing: i, disableInteraction: a, ...r } = e,
        { setExpanded: d } = tr(),
        { shouldShowSuggestions: c, handleDismissSuggestions: o } = (function (e) {
            let [t, l] = s.useState(!1),
                n = W(e.type),
                i = (0, V.uA)(e);
            return {
                shouldShowSuggestions: !n && !t && !i,
                handleDismissSuggestions: s.useCallback(() => {
                    l(!0);
                }, []),
            };
        })(t),
        u = i && !a,
        g = u && c,
        m = (0, V.L)(t),
        x = (0, V.FM)(t, { showEditingControls: u }),
        f = (0, V.uA)(t),
        I = 1 === (0, V.cv)(t.type);
    return (0, n.jsx)(tX, {
        widget: t,
        user: l,
        allowEditing: i,
        disableInteraction: a,
        headerTitle: m,
        headerSubtitle: x,
        headerActionButtons:
            u && !I
                ? [
                      (0, n.jsx)(
                          tl,
                          { disabled: f, widgetType: t.type, widget: t, onAddGame: () => d(!0) },
                          `${t.type}-browse-games-popout`,
                      ),
                  ]
                : void 0,
        trailingContent: g && (0, n.jsx)(tF, { userId: l.id, widgetType: t.type, onDismiss: o, className: tU.r }),
        ...r,
    });
}
function tV(e) {
    let { widget: t, ...l } = e;
    return (0, n.jsx)(ts, { widgetType: t.type, children: (0, n.jsx)(tH, { widget: t, ...l }) });
}
function tK(e) {
    let { widget: t, ...l } = e;
    return (0, i.bG)([a.A], () => a.A.getApplication(t.applicationId)?.conjureProjectId != null, [t.applicationId]) &&
        !0 !== l.disableInteraction
        ? (0, n.jsx)(y.A, {
              widget: t,
              ...l,
              className: v,
              trailingContent: (0, n.jsx)(N, {
                  user: l.user,
                  applicationId: t.applicationId,
                  guildId: l.guildId ?? null,
              }),
          })
        : (0, n.jsx)(y.A, { widget: t, ...l });
}
function tW(e) {
    let { widget: t, ...l } = e;
    return t instanceof w.R
        ? (0, n.jsx)(tK, { widget: t, ...l })
        : (0, S.fu)(t)
          ? (0, n.jsx)(tV, { widget: t, ...l })
          : t instanceof T.kM
            ? (0, n.jsx)(eZ, { widget: t, ...l })
            : null;
}
