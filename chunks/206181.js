n.d(t, { u: () => tJ });
var l = n(477900),
    i = n(855986),
    a = n(587895),
    s = n(582128),
    r = n(939249),
    d = n(43990),
    o = n(429913),
    c = n(38145),
    u = n(100663),
    g = n(46653),
    m = n(416733),
    x = n(881116),
    f = n(260498),
    h = n(95264),
    I = n(872587),
    j = n(325137),
    p = n(964349),
    E = n(258576),
    A = n(792996),
    C = n(870771);
let b = C.HL;
function v(e) {
    let { user: t, applicationId: n, guildId: a } = e,
        b = (0, i.bG)([g.default], () => g.default.getId() === t.id, [t.id]),
        v = (0, o.h)(n) ?? null,
        N = v?.conjureProjectId ?? null,
        w = (0, j.A)(null, "ConjureProfileWidgetAttribution", !b && null != N),
        { creator: S } = (0, m.A)(w ? v : null, null, w),
        R = (0, i.bG)(
            [f.Ay],
            () => {
                let e = w && null != N ? f.Ay.getProject(N) : null;
                return null != e && (0, f.H_)(e) ? e : null;
            },
            [w, N],
        ),
        T = s.useCallback(() => {
            null != S && ((0, c.M)(), (0, u.openUserProfileModal)({ userId: S.id, guildId: a }));
        }, [S, a]),
        _ = s.useCallback(() => {
            null != R && ((0, c.M)(), (0, h.A)(R, a));
        }, [R, a]),
        y = s.useCallback(() => {
            (0, c.H)(() => (0, I.A)(null));
        }, []);
    if (!w) return null;
    let k = null != S ? (0, l.jsx)(x.A, { creator: S, guildId: a, color: "text-subtle" }) : null;
    return (0, l.jsxs)("div", {
        className: C.qr,
        children: [
            (0, l.jsx)("div", {
                className: C.V2,
                children: (0, l.jsx)("div", {
                    className: C.xL,
                    children:
                        null == S
                            ? null
                            : S.id === t.id
                              ? (0, l.jsx)("div", { className: C.RM, children: k })
                              : (0, l.jsx)(r.D, { className: C.Dw, onClick: T, children: k }),
                }),
            }),
            (0, l.jsxs)("div", {
                className: C.o1,
                children: [
                    null != R
                        ? (0, l.jsx)(d.$, {
                              variant: "primary",
                              size: "sm",
                              text: A.intl.string(E.default.XWgAfc),
                              onClick: _,
                          })
                        : null,
                    (0, l.jsx)(p.A, { text: A.intl.string(E.default.ewjRj6), variant: "secondary", onClick: y }),
                ],
            }),
        ],
    });
}
var N = n(633075),
    w = n(424595),
    S = n(289173),
    R = n(591410),
    T = n(172218),
    _ = n(540185),
    y = n(192308),
    k = n(866665),
    P = n(408278),
    L = n(499373),
    D = n(834730),
    O = n(775602),
    G = n(793574),
    M = n(734066),
    F = n(682176),
    U = n(111994),
    X = n(183555),
    H = n(735321),
    K = n(851767);
function W(e) {
    return (0, i.bG)(
        [g.default, K.A],
        () => (K.A.getUserProfile(g.default.getId())?.widgets ?? []).some((t) => t.type === e),
        [e],
    );
}
var V = n(403777),
    Y = n(40989),
    B = n(765178),
    z = n(789645);
(n(323874), n(14289), n(35956));
var q = n(858899),
    Q = n(762555),
    J = n(341923),
    $ = n(489496),
    Z = n(956050),
    ee = n(132319),
    et = n(195880),
    en = n(958805),
    el = n(219222),
    ei = n(518477),
    ea = n(696016);
function es(e) {
    let { widgetClipId: t, gameId: n, className: i } = e,
        { trackUserProfileEditAction: a } = (0, X.NJ)(),
        s = A.intl.string(A.t["4z6ldH"]);
    return (0, l.jsx)("div", {
        className: i,
        children: (0, l.jsx)(k.m, {
            text: s,
            ariaHidden: !0,
            children: (0, l.jsx)(P.K, {
                "aria-label": s,
                icon: z.XSmallIcon,
                size: "sm",
                variant: "overlay-secondary",
                onClick: function () {
                    ((0, el._V)(t),
                        (0, H.mC)(t),
                        B.O.announce(A.intl.string(A.t.VCQXvr)),
                        a({ action: "CLIP_UPLOAD_CANCELED", widgetEdited: _.x.CLIPS_GALLERY, gameId: n }));
                },
            }),
        }),
    });
}
n(600253);
var er = n(741934);
n(926675);
var ed = n(265872),
    eo = n(305866),
    ec = n(770178),
    eu = n(55999),
    eg = n(229087),
    em = n(394245),
    ex = n(382701),
    ef = n(408519);
function eh(e) {
    let { clipId: t, tags: n, allowEditing: i, disableInteraction: a = !1, onEditingChange: r } = e,
        d = i && !a,
        o = s.useMemo(() => n?.filter((e) => null != (0, em.W)(e)) ?? [], [n]),
        c = o.length > 0,
        u = d && o.length < 20,
        { trackUserProfileEditAction: g } = (0, X.NJ)(),
        m = s.useRef(null),
        x = s.useRef(new Map()),
        f = s.useRef(null),
        h = s.useRef(null),
        I = s.useRef(null),
        [j, p] = s.useState(o.length),
        [E, C] = s.useState(!1),
        [b, v] = s.useState(!1),
        N = E || b;
    (s.useEffect(() => {
        r(N);
    }, [N, r]),
        s.useEffect(() => () => r(!1), [r]));
    let w = s.useCallback(
            (e, n) => {
                ((0, H.$6)(t, e),
                    g({ action: "added" === n ? "TAG_ADDED" : "TAG_REMOVED", widgetEdited: _.x.CLIPS_GALLERY }));
            },
            [t, g],
        ),
        S = s.useCallback(() => {
            (v(!0), g({ action: "PRESS_ADD_TAG", widgetEdited: _.x.CLIPS_GALLERY }));
        }, [g]),
        R = s.useCallback(() => v(!1), []),
        T = s.useCallback(
            (e) => {
                ((0, H.Fo)(t, e), g({ action: "TAG_REMOVED", widgetEdited: _.x.CLIPS_GALLERY }));
            },
            [t, g],
        ),
        y = s.useCallback(() => {
            if (E) return;
            let e = m.current?.getBoundingClientRect().width ?? 0;
            if (0 === e || 0 === o.length) return void p(o.length);
            let t = I.current?.getBoundingClientRect().width ?? 0,
                n = f.current?.getBoundingClientRect().width ?? 0,
                l = e - (t > 0 ? t + 4 : 0),
                i = o.map((e) => x.current.get(e)?.offsetWidth ?? 0);
            function a(e, t) {
                let n = 0;
                for (let t = 0; t < e; t++) n += i[t] + 4 * (t > 0);
                return n <= t;
            }
            if (a(o.length, l)) return void p(o.length);
            let s = l - (n + 4),
                r = 0;
            for (; r < o.length && a(r + 1, s);) r++;
            p(r);
        }, [o, E]);
    (0, ec.g)(m, y);
    let k = o.length - j,
        P = k > 0,
        L = s.useCallback(
            (e) => {
                (1 === k && C(!1), T(e));
            },
            [T, k],
        );
    return c || u
        ? (0, l.jsxs)("div", {
              className: ef.kL,
              ref: m,
              children: [
                  (0, l.jsxs)("ul", {
                      className: ef.xP,
                      "aria-hidden": !0,
                      children: [
                          o.map((e) =>
                              (0, l.jsx)(
                                  eg.A,
                                  {
                                      tag: e,
                                      variant: "filled",
                                      onRemove: d ? () => {} : void 0,
                                      ref: (t) => {
                                          null != t && x.current.set(e, t);
                                      },
                                  },
                                  e,
                              ),
                          ),
                          (0, l.jsx)("li", {
                              className: ef.lv,
                              ref: f,
                              children: (0, l.jsx)(D.E, {
                                  variant: "footnote/medium",
                                  color: "none",
                                  children: `+${o.length}`,
                              }),
                          }),
                      ],
                  }),
                  c &&
                      (0, l.jsx)("ul", {
                          className: ef.nM,
                          "aria-label": A.intl.string(A.t["4Rq3a7"]),
                          children: o
                              .slice(0, j)
                              .map((e) =>
                                  (0, l.jsx)(eg.A, { tag: e, variant: "filled", onRemove: d ? () => T(e) : void 0 }, e),
                              ),
                      }),
                  P &&
                      (0, l.jsx)(eI, {
                          buttonRef: h,
                          numHidden: k,
                          isOpen: E,
                          onOpenChange: C,
                          disableInteraction: a,
                          children: o.map((e) =>
                              (0, l.jsx)(eg.A, { tag: e, className: ef.Hl, onRemove: d ? () => L(e) : void 0 }, e),
                          ),
                      }),
                  u && (0, l.jsx)(eu.A, { tags: o, onTagsChange: w, onOpen: S, onClose: R, variant: "filled", ref: I }),
              ],
          })
        : null;
}
function eI(e) {
    let { buttonRef: t, numHidden: n, isOpen: i, onOpenChange: a, disableInteraction: s, children: d } = e,
        o = A.intl.string(A.t.pWHvBI);
    return s
        ? (0, l.jsx)("div", {
              className: `${ef.lv} ${ex.r9}`,
              ref: t,
              children: (0, l.jsx)(D.E, { variant: "footnote/medium", color: "none", children: `+${n}` }),
          })
        : (0, l.jsx)(ed.Y, {
              targetElementRef: t,
              position: "top",
              align: "left",
              shouldShow: i,
              onRequestOpen: () => a(!0),
              onRequestClose: () => a(!1),
              renderPopout: () =>
                  (0, l.jsx)(eo.l, {
                      className: ef.Kt,
                      "aria-label": o,
                      returnRef: t,
                      children: (0, l.jsx)("ul", { className: ef.ns, children: d }),
                  }),
              children: (e) =>
                  (0, l.jsx)(k.m, {
                      text: o,
                      ariaHidden: !0,
                      children: (0, l.jsx)(r.D, {
                          ...e,
                          innerRef: t,
                          "aria-label": o,
                          "aria-expanded": i,
                          className: ef.lv,
                          children: (0, l.jsx)(D.E, { variant: "footnote/medium", color: "none", children: `+${n}` }),
                      }),
                  }),
          });
}
var ej = n(503698),
    ep = n.n(ej),
    eE = n(3026),
    eA = n(34011),
    eC = n(22231),
    eb = n(404760),
    ev = n(936026);
function eN(e) {
    let { value: t, isPlaceholder: n = !1 } = e;
    return (0, l.jsx)(D.E, {
        variant: "body-sm/medium",
        color: "text-overlay-light",
        className: ep()(ev.Qw, { [ev.qf]: n }),
        children: (0, l.jsx)(eE.A, { children: t }),
    });
}
function ew(e) {
    let { clipId: t, title: n, onEditingChange: i } = e,
        { trackUserProfileEditAction: a } = (0, X.NJ)(),
        r = s.useCallback(
            (e) => {
                let l = e.trim();
                l !== n.trim() &&
                    ((0, H.mI)(t, l),
                    a({ action: "CLIP_TITLE_EDITED", widgetEdited: _.x.CLIPS_GALLERY, numCharacters: l.length }));
            },
            [t, n, a],
        ),
        d = A.intl.string(A.t["2gwc+H"]);
    return (
        s.useEffect(() => (i(!1), () => i(!1)), [i]),
        (0, l.jsx)("div", {
            className: ep()(eb.kL, eb.oE, ev.ZZ),
            children: (0, l.jsx)(eA.w, {
                value: n,
                onCommit: r,
                onFocus: () => i(!0),
                onBlur: () => i(!1),
                autoComplete: "off",
                defaultDirty: !0,
                hideLabel: !0,
                paddingBlock: "md",
                paddingInline: "sm",
                scrollIntoViewOnFocus: !0,
                preview: (0, l.jsxs)("span", {
                    className: ep()(ev.$, ev.TG),
                    children: [
                        (0, l.jsx)(eC.PencilIcon, { size: "xxs", color: "currentColor", className: ev.wz }),
                        "" === n.trim()
                            ? (0, l.jsx)(eN, { value: d, isPlaceholder: !0 })
                            : (0, l.jsx)(eN, { value: n }),
                    ],
                }),
                placeholder: d,
                label: A.intl.string(A.t.PDnM11),
                maxLength: 200,
            }),
        })
    );
}
function eS(e) {
    let { clipId: t, title: n, allowEditing: i, onEditingChange: a } = e,
        s = null != n && "" !== n.trim();
    return i || s
        ? i
            ? (0, l.jsx)(ew, { clipId: t, title: n ?? "", onEditingChange: a })
            : (0, l.jsx)("span", { className: ev.$, children: (0, l.jsx)(eN, { value: n ?? "" }) })
        : null;
}
var eR = n(663341),
    eT = n(451395),
    e_ = n(823016),
    ey = n(241326);
function ek(e) {
    let { widgetClipId: t, gameId: n, className: i } = e,
        { trackUserProfileEditAction: a } = (0, X.NJ)(),
        s = A.intl.string(A.t.ib6Mgx);
    return (0, l.jsx)("div", {
        className: i,
        children: (0, l.jsx)(k.m, {
            text: s,
            ariaHidden: !0,
            children: (0, l.jsx)(P.K, {
                "aria-label": s,
                icon: ey.TrashIcon,
                size: "sm",
                variant: "overlay-secondary",
                onClick: function () {
                    ((0, H.mC)(t),
                        B.O.announce(A.intl.string(A.t.zyPNb3)),
                        a({ action: "CLIP_REMOVED", widgetEdited: _.x.CLIPS_GALLERY, gameId: n }));
                },
            }),
        }),
    });
}
var eP = n(233002);
function eL(e) {
    let { item: t, index: n, isSelected: i, onSelect: a, allowEditing: d } = e,
        { registerDragHandleRef: o, manageFocusOnReorder: c } = (0, e_.r)(),
        { trackUserProfileEditAction: u } = (0, X.NJ)(),
        g = s.useRef(null),
        m = s.useCallback(
            (e, t) => {
                e !== t && ((0, H.N5)(e, t), u({ action: "CLIP_REORDERED", widgetEdited: _.x.CLIPS_GALLERY }));
            },
            [u],
        ),
        x = d && ("saved" === t.status || "pending" === t.status),
        f = d && "uploading" === t.status,
        h = (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(r.D, {
                    className: ep()(eP.Vs, { [eP.wH]: i }),
                    "aria-pressed": i,
                    "aria-label": A.intl.formatToPlainString(A.t.zrtAwA, { clipNumber: n + 1 }),
                    onClick: () => a(t.key),
                    children: (0, l.jsx)(er.A, { item: t, ringSize: "sm", className: eP.nC }),
                }),
                x &&
                    (0, l.jsxs)(l.Fragment, {
                        children: [
                            (0, l.jsx)(eT.jV, { buttonRef: o(t.key), className: eP.BU }),
                            (0, l.jsx)(ek, { widgetClipId: t.key, gameId: t.gameId, className: eP.nM }),
                        ],
                    }),
                f && (0, l.jsx)(es, { widgetClipId: t.key, gameId: t.gameId, className: eP.nM }),
            ],
        });
    return (0, l.jsx)("li", {
        ref: g,
        className: eP.NI,
        children: x
            ? (0, l.jsx)(eT.mG, {
                  index: n,
                  itemId: t.key,
                  listType: _.x.CLIPS_GALLERY,
                  itemType: "WIDGET_CLIP",
                  itemPreviewProps: { item: t, getWidth: () => g.current?.offsetWidth },
                  "aria-label": A.intl.formatToPlainString(A.t.P9nKjJ, { positionNumber: n + 1 }),
                  onReorder: m,
                  onEnd: () => c(t.key),
                  className: eP.oE,
                  dropBeforeClassName: eP.A,
                  dropAfterClassName: eP.Ze,
                  draggingClassName: eP.Id,
                  children: h,
              })
            : h,
    });
}
function eD(e) {
    let { items: t, selectedKey: n, onSelect: i, onAddClip: a, allowEditing: s = !1 } = e,
        d = Math.max(0, 4 - t.length),
        o = (0, l.jsxs)("ul", {
            className: eP.Xm,
            style: { "--custom-clips-filmstrip-slots": 4 },
            children: [
                t.map((e, t) =>
                    (0, l.jsx)(eL, { item: e, index: t, isSelected: e.key === n, onSelect: i, allowEditing: s }, e.key),
                ),
                null != a &&
                    Array.from({ length: d }, (e, t) =>
                        (0, l.jsx)(
                            "li",
                            {
                                className: eP.NI,
                                children: (0, l.jsx)(r.D, {
                                    className: eP.Yn,
                                    "aria-label": A.intl.string(A.t.rI0i0a),
                                    onClick: a,
                                    children: (0, l.jsx)(eR.PlusLargeIcon, { size: "sm", color: "currentColor" }),
                                }),
                            },
                            `empty-${t}`,
                        ),
                    ),
            ],
        });
    return s ? (0, l.jsx)(e_.B, { emptyListFallbackRef: null, children: o }) : o;
}
var eO = n(729475),
    eG = n(358618),
    eM = n(983851);
function eF(e) {
    let { isMuted: t, onToggleMuted: n, onFullscreen: i } = e,
        a = A.intl.string(A.t.dcl9MQ),
        s = A.intl.string(t ? A.t.YqAjXy : A.t.w4m945);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(k.m, {
                text: a,
                ariaHidden: !0,
                children: (0, l.jsx)(P.K, {
                    "aria-label": a,
                    icon: eO.FullscreenEnterIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: i,
                }),
            }),
            (0, l.jsx)(k.m, {
                text: s,
                ariaHidden: !0,
                children: (0, l.jsx)(P.K, {
                    "aria-label": s,
                    icon: t ? eG.VoiceXIcon : eM.VoiceNormalIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: n,
                }),
            }),
        ],
    });
}
var eU = n(798108),
    eX = n(224360),
    eH = n(335978);
function eK(e) {
    let { clip: t, onAddClip: n } = e,
        i = A.intl.formatToPlainString(A.t.gPRdVj, { clipName: t.name ?? t.applicationName }),
        a = s.useCallback(() => n(t), [t, n]);
    return (0, l.jsx)(k.m, {
        text: i,
        ariaHidden: !0,
        children: (0, l.jsxs)(r.D, {
            className: eH.Vs,
            "aria-label": i,
            onClick: a,
            children: [
                (0, l.jsx)("img", { src: t.thumbnail, alt: "", className: eH.xn, loading: "lazy" }),
                (0, l.jsx)(eR.PlusLargeIcon, { size: "sm", color: "currentColor", className: eH.Xv }),
            ],
        }),
    });
}
function eW(e) {
    let { clips: t, onAddClip: n, ...i } = e;
    return (0, l.jsx)(eX.A, {
        ...i,
        children: (0, l.jsx)("ul", {
            className: eH.p_,
            children: t.map((e) =>
                (0, l.jsx)("li", { className: eH.NI, children: (0, l.jsx)(eK, { clip: e, onAddClip: n }) }, e.id),
            ),
        }),
    });
}
var eV = n(769015),
    eY = n(409626),
    eB = n(692969),
    ez = n(202163),
    eq = n(207803),
    eQ = n(485745),
    eJ = n(308766);
function e$(e) {
    let { gameId: t, userId: n, className: i } = e,
        { gameRecord: a } = (0, ez.Ay)(t),
        d = (0, eQ.A)(),
        o = (0, eB.A)({
            location: "WidgetClipGameIcon",
            applicationId: t,
            source: eY.GameProfileSources.UserProfile,
            sourceUserId: n,
        }),
        c = s.useCallback(
            (e) => {
                if (d) {
                    (e.preventDefault(), e.stopPropagation(), (0, eq.VQ)());
                    return;
                }
                o?.(e);
            },
            [d, o],
        ),
        u = a?.name;
    if (null == u) return null;
    let g = (0, l.jsx)(eV.A, { game: a, size: eV.M.XSMALL, allowUnknownGameIcon: !1 });
    return (0, l.jsx)(k.m, {
        text: u,
        ariaHidden: !0,
        children:
            null == o
                ? (0, l.jsx)(k.m, {
                      text: u,
                      ariaHidden: !0,
                      children: (0, l.jsx)("div", { className: i, children: g }),
                  })
                : (0, l.jsx)(r.D, {
                      className: ep()(eJ.v, i),
                      "aria-label": A.intl.formatToPlainString(A.t["8QLQB+"], { gameName: u }),
                      onClick: c,
                      children: g,
                  }),
    });
}
function eZ(e) {
    return null != e.applicationId && 0 !== e.length;
}
var e0 = n(558285),
    e1 = n(608857),
    e2 = n(419490),
    e8 = n(409067),
    e9 = n(716112);
function e5(e) {
    let { onClick: t } = e,
        n = A.intl.string(A.t.rI0i0a);
    return (0, l.jsx)(k.m, {
        text: n,
        asContainer: !0,
        ariaHidden: !0,
        children: (0, l.jsx)(P.K, {
            variant: "secondary",
            size: "sm",
            icon: L.PlusMediumIcon,
            "aria-label": n,
            onClick: t,
        }),
    });
}
function e6() {
    return (0, l.jsx)("div", {
        className: e9.p$,
        children: (0, l.jsx)(D.E, {
            variant: "body-xs/normal",
            color: "text-subtle",
            children: A.intl.format(A.t.FEcbkU, { maxClips: 4 }),
        }),
    });
}
function e7(e) {
    let t,
        a,
        { widget: d, user: o, allowEditing: c, disableInteraction: u, ...g } = e,
        [m, x] = s.useState(!1),
        [f, h] = s.useState(!1),
        [I, j] = s.useState(!0),
        p = (0, i.bG)([O.Ay], () => O.Ay.useReducedMotion),
        E = (0, T.K)(h, 0.5),
        [C, b] = s.useState(!1),
        [v, N] = s.useState(!1),
        w = s.useRef(void 0),
        S = (0, e1.A)(d),
        R =
            ((t = (0, i.yK)([e2.Ay], () => Object.values(e2.Ay.getClips()))),
            (a = (0, i.bG)([e2.Ay], () => e2.Ay.getSettings().showPovClipsInGallery)),
            s.useMemo(() => {
                let e = new Set();
                for (let t of d.clips) null != t.localClipId && e.add(t.localClipId);
                return t
                    .filter((t) => !(e.has(t.id) || !eZ(t) || (!a && (0, e8.kD)(t))))
                    .sort((e, t) => {
                        let n = !0 === e.isFavorite;
                        return n !== (!0 === t.isFavorite) ? (n ? -1 : 1) : t.createdAt - e.createdAt;
                    })
                    .slice(0, 3);
            }, [t, a, d.clips])),
        [k, P] = s.useState(null),
        L = S.find((e) => e.key === k) ?? S[0],
        D = (0, M.sw)(),
        { trackUserProfileAction: K, trackUserProfileEditAction: B } = (0, X.NJ)(),
        z = c && !0 !== u,
        ed = 0 === S.length,
        eo = S.length >= 4,
        ec = z && D && !eo,
        eu = z || S.length > 1,
        [eg] = s.useState(() => R.length >= 3),
        [em, ex] = s.useState(!1),
        ef = W(d.type),
        eI = ec && !ef && eg && !em && R.length > 0,
        ej = s.useCallback(() => {
            (ex(!0), B({ action: "DISMISS_SUGGESTED_CLIPS", widgetEdited: _.x.CLIPS_GALLERY }));
        }, [B]),
        ep = s.useCallback(
            (e) => {
                (P(e), e !== L?.key && K({ action: "SELECT_CLIP", widgetType: _.x.CLIPS_GALLERY }));
            },
            [L?.key, K],
        ),
        eE = s.useMemo(() => (!0 === u ? [] : S.filter(e1.K)), [S, u]),
        eA = null != L ? eE.findIndex((e) => e.key === L.key) : -1,
        eC = s.useCallback(() => {
            eA < 0 ||
                (K({ action: "PRESS_PLAY_CLIP", widgetType: _.x.CLIPS_GALLERY }),
                (0, e0.A)({ clips: eE, startingIndex: eA }));
        }, [eE, eA, K]),
        eb = s.useCallback(() => {
            let e = !I;
            (j(e), K({ action: e ? "MUTE_CLIP_PREVIEW" : "UNMUTE_CLIP_PREVIEW", widgetType: _.x.CLIPS_GALLERY }));
        }, [I, K]),
        ev = s.useCallback(() => {
            if (eA < 0) return;
            let e = eE[(eA + 1) % eE.length];
            null != e && P(e.key);
        }, [eE, eA]),
        eN = eA >= 0 && !p && f,
        ew = (eN || m) && !C && !v,
        eR = s.useCallback(() => {
            eA < 0 ||
                eN ||
                (w.current = window.setTimeout(() => {
                    (x(!0), K({ action: "HOVER_PLAY_CLIP", widgetType: _.x.CLIPS_GALLERY }));
                }, 150));
        }, [eN, eA, K]),
        eT = s.useCallback(() => {
            (window.clearTimeout(w.current), x(!1));
        }, []);
    (s.useEffect(() => () => window.clearTimeout(w.current), []),
        s.useEffect(() => {
            (0, F.v)();
        }, []));
    let e_ = s.useCallback(
            (e, t) => {
                let n = (function (e, t) {
                    let n;
                    if (null == e.applicationId)
                        return ((0, q.P0)({ text: A.intl.string(A.t.xcLXWy), variant: "critical" }), null);
                    let l = (0, et.m)();
                    if (
                        !(0, H.$C)({
                            status: "uploading",
                            id: l,
                            localClipId: e.id,
                            gameId: e.applicationId,
                            title: (0, ee.l)(e),
                            thumbnail: e.thumbnail,
                            clipEventsTimeline:
                                (n = (0, Q.lz)(e)?.filter((e) => null != e.game) ?? []).length > 0
                                    ? n.slice(0, 100)
                                    : void 0,
                        })
                    )
                        return null;
                    let i = new AbortController();
                    return (
                        (0, el.yf)(l, i),
                        (async function (e, t, n, l, i) {
                            let { analyticsLocations: a, source: s, trackEditAction: r } = i,
                                d = "exporting";
                            try {
                                let i = await (0, $.VO)(e, { analyticsLocations: a, watermark: (0, J.s)() });
                                if (l.signal.aborted || !(0, H.iu)(t)) return;
                                ((d = "uploading"),
                                    (async function (e, t) {
                                        let n = URL.createObjectURL(t);
                                        try {
                                            let t = await (0, Z.m)(n, 0);
                                            (0, H.QN)(e, t);
                                        } catch (e) {
                                            ea.GU.warn(
                                                `Clips gallery widget thumbnail refresh failed; keeping placeholder: ${e}`,
                                            );
                                        } finally {
                                            URL.revokeObjectURL(n);
                                        }
                                    })(t, i).catch(() => {}));
                                let o = new File([i], "clip.mp4", { type: "video/mp4" }),
                                    c = await en.A.uploadWidgetClip(o, {
                                        onProgress: (e) => (0, el.Fj)(t, e),
                                        signal: l.signal,
                                    });
                                if (!(0, H.WX)(t, c)) return;
                                r({
                                    action: s === ei.IE.PICKER ? "CLIP_ADDED_FROM_PICKER" : "CLIP_ADDED_FROM_SUGGESTED",
                                    widgetEdited: _.x.CLIPS_GALLERY,
                                    gameId: n,
                                });
                            } catch (i) {
                                if (l.signal.aborted) return;
                                ((0, H.mC)(t),
                                    ea.GU.error("Failed to upload a clip for the clips gallery widget", i, {
                                        stage: d,
                                        clipType: e.type,
                                        crop: e.editMetadata?.crop,
                                        trackTypes: e.tracks?.map((e) => e.type),
                                    }),
                                    (0, q.P0)({ text: A.intl.string(A.t.iufib1), variant: "critical" }),
                                    r({
                                        action: "exporting" === d ? "CLIP_EXPORT_FAILED" : "CLIP_UPLOAD_FAILED",
                                        widgetEdited: _.x.CLIPS_GALLERY,
                                        gameId: n,
                                    }));
                            } finally {
                                (0, el.cG)(t);
                            }
                        })(e, l, e.applicationId, i, t),
                        l
                    );
                })(e, { analyticsLocations: [G.A.USER_PROFILE_MODAL_V2], source: t, trackEditAction: B });
                null != n && P(n);
            },
            [B],
        ),
        ey = s.useCallback((e) => e_(e, ei.IE.SUGGESTED), [e_]),
        eP = s.useCallback(() => {
            (B({ action: "PRESS_ADD_CLIP", widgetEdited: _.x.CLIPS_GALLERY }),
                (0, y.mM)(
                    async () => {
                        let { default: e } = await Promise.all([
                            n.e(277162),
                            n.e(648715),
                            n.e(922095),
                            n.e(224529),
                            n.e(19385),
                            n.e(718955),
                            n.e(685611),
                            n.e(553829),
                            n.e(925044),
                            n.e(684439),
                            n.e(865257),
                            n.e(228767),
                            n.e(323079),
                            n.e(906887),
                            n.e(351598),
                            n.e(818499),
                            n.e(225084),
                            n.e(970846),
                            n.e(795807),
                            n.e(838090),
                            n.e(203930),
                            n.e(599201),
                            n.e(317225),
                            n.e(146733),
                            n.e(124060),
                            n.e(146566),
                            n.e(538887),
                            n.e(32661),
                            n.e(696123),
                            n.e(371482),
                            n.e(237834),
                            n.e(480436),
                            n.e(875842),
                            n.e(858337),
                            n.e(97210),
                            n.e(820683),
                            n.e(901922),
                            n.e(583518),
                            n.e(918024),
                            n.e(529570),
                            n.e(507406),
                            n.e(877745),
                            n.e(472627),
                            n.e(466147),
                            n.e(16954),
                            n.e(501962),
                            n.e(350681),
                            n.e(280559),
                            n.e(156132),
                            n.e(974049),
                            n.e(237715),
                            n.e(895008),
                            n.e(231782),
                            n.e(377683),
                            n.e(698101),
                            n.e(746623),
                            n.e(306270),
                            n.e(159776),
                            n.e(626750),
                            n.e(689160),
                            n.e(827037),
                            n.e(520342),
                            n.e(270933),
                        ]).then(n.bind(n, 526452));
                        return (t) =>
                            (0, l.jsx)(e, {
                                ...t,
                                initialMainLink: U.oH.ALL_CLIPS,
                                picker: {
                                    onPick: (e) => {
                                        (((e) => e_(e, ei.IE.PICKER))(e), t.onClose());
                                    },
                                    action: U.qh.UPLOAD,
                                    filterClip: eZ,
                                    allowMultiSelect: !1,
                                },
                            });
                    },
                    { modalKey: ea.nm },
                ));
        }, [e_, B]);
    return (0, l.jsx)(Y.A, {
        userId: o.id,
        widget: d,
        allowEditing: c,
        disableInteraction: u,
        headerTitle: (0, H.L)(d),
        headerSubtitle: z && !ed ? A.intl.format(A.t.pb2Was, { numClips: 4 }) : void 0,
        headerActionButtons: ec && ed ? [(0, l.jsx)(e5, { onClick: eP }, "clips-gallery-add-clip")] : void 0,
        trailingContent:
            eI &&
            (0, l.jsx)("div", {
                className: e9.$k,
                children: (0, l.jsx)(eW, { clips: R, onAddClip: ey, onDismiss: ej }),
            }),
        ...g,
        children:
            null != L
                ? (0, l.jsxs)("div", {
                      className: e9.nV,
                      children: [
                          (0, l.jsxs)("div", {
                              ref: E,
                              className: e9.aM,
                              onMouseEnter: eR,
                              onMouseLeave: eT,
                              children: [
                                  (0, l.jsx)(er.A, {
                                      item: L,
                                      ringSize: "lg",
                                      isPlaying: ew,
                                      isMuted: I,
                                      modalKey: (0, V.n1)(o.id, g.guildId),
                                      fit: "contain",
                                      onEnded: eE.length > 1 ? ev : void 0,
                                      className: e9.VH,
                                  }),
                                  eA >= 0 &&
                                      !C &&
                                      !v &&
                                      (0, l.jsx)(r.D, {
                                          className: e9.Hf,
                                          "aria-label": A.intl.string(A.t.CscLHM),
                                          onClick: eC,
                                      }),
                                  ("saved" === L.status || "pending" === L.status) &&
                                      (0, l.jsx)(e$, { gameId: L.gameId, userId: o.id, className: e9.AT }),
                                  z &&
                                      "uploading" === L.status &&
                                      (0, l.jsx)(es, { widgetClipId: L.key, gameId: L.gameId, className: e9.MY }),
                                  z
                                      ? ("saved" === L.status || "pending" === L.status) &&
                                        (0, l.jsx)("div", {
                                            className: e9.nP,
                                            children: (0, l.jsx)(ek, { widgetClipId: L.key, gameId: L.gameId }),
                                        })
                                      : eA >= 0 &&
                                        (0, l.jsx)("div", {
                                            className: e9.nP,
                                            children: (0, l.jsx)(eF, {
                                                isMuted: I,
                                                onToggleMuted: eb,
                                                onFullscreen: eC,
                                            }),
                                        }),
                                  (0, l.jsx)(eU.A, {
                                      children:
                                          ("saved" === L.status || "pending" === L.status) &&
                                          (0, l.jsxs)(l.Fragment, {
                                              children: [
                                                  (0, l.jsx)(eS, {
                                                      clipId: L.key,
                                                      title: L.title,
                                                      allowEditing: z,
                                                      onEditingChange: b,
                                                  }),
                                                  (0, l.jsx)(eh, {
                                                      clipId: L.key,
                                                      tags: L.tags,
                                                      allowEditing: c,
                                                      disableInteraction: u,
                                                      onEditingChange: N,
                                                  }),
                                              ],
                                          }),
                                  }),
                              ],
                          }),
                          eu &&
                              (0, l.jsx)(eD, {
                                  items: S,
                                  selectedKey: L.key,
                                  onSelect: ep,
                                  onAddClip: ec ? eP : void 0,
                                  allowEditing: z,
                              }),
                      ],
                  })
                : (0, l.jsx)(e6, {}),
    });
}
var e3 = n(896170),
    e4 = n(873200),
    te = n(778747),
    tt = n(321108),
    tn = n(106191),
    tl = n(404277),
    ti = n(939200),
    ta = n(813832),
    ts = n(67710);
function tr(e) {
    let { widgetType: t, widget: n, onAddGame: i, children: a, ...r } = e,
        d = s.useMemo(() => new Set(n.games.map((e) => e.gameId)), [n.games]),
        { trackUserProfileEditAction: o } = (0, X.NJ)(),
        [c, u] = s.useState(""),
        g = s.useRef(""),
        {
            options: m,
            matchSorterOptions: x,
            metadataByGameId: f,
            onSelect: h,
            endSession: I,
        } = (0, ti.R)({ surface: te.K.PROFILE_WIDGET, query: c }),
        j = c.trim().length > 0,
        { gameIds: p, onAddGame: E } = (0, ta.S)(t),
        C = (0, tt.A)(p),
        b = s.useCallback(
            (e) => {
                (h(e),
                    (0, H.ew)({ widgetType: t, game: { gameId: e } }),
                    B.O.announce(A.intl.string(A.t.q0U3DE)),
                    o({ action: "GAME_ADDED", gameId: e, widgetEdited: t }),
                    p.includes(e) && E(e),
                    i?.());
            },
            [t, o, i, p, E, h],
        ),
        v = s.useMemo(() => {
            let e = new Map(
                m.map((e) => [
                    String(e.value),
                    { id: String(e.value), value: String(e.value), label: e.label, disabled: d.has(e.value) },
                ]),
            );
            if (j) return [...e.values()];
            let t = C.filter((e) => !d.has(e.id) && (0, H.XX)(e)).map((e) => ({
                    id: String(e.id),
                    value: String(e.id),
                    label: e.name,
                    disabled: !1,
                })),
                n = new Set(t.map((e) => e.id)),
                l = [...e.values()].filter((e) => !n.has(e.id));
            return [...t, ...l];
        }, [m, d, C, j]),
        N = s.useMemo(() => {
            let e = new Map(f);
            for (let t of C) e.set(t.id, { icon: t.media?.icon, platformAvailability: t.platformAvailability });
            return e;
        }, [f, C]),
        w = s.useCallback(
            (e) => {
                let t = e.value,
                    n = null != t ? N.get(t) : void 0;
                return (0, l.jsxs)("div", {
                    className: ts.mN,
                    children: [
                        null != t &&
                            (0, l.jsx)(tn.A, {
                                game: { id: t, icon: n?.icon },
                                iconClassName: ts.DG,
                                withBackground: !0,
                            }),
                        (0, l.jsx)(D.E, {
                            variant: "body-md/medium",
                            color: "currentColor",
                            lineClamp: 1,
                            className: ts.EF,
                            children: e.label,
                        }),
                        (0, l.jsx)(tl.A, { platforms: n?.platformAvailability }),
                    ],
                });
            },
            [N],
        ),
        S = s.useCallback((e) => e, []),
        R = s.useMemo(() => ({ ...x, threshold: e3.Ht.rankings.CONTAINS, keys: ["label"] }), [x]),
        T = s.useCallback((e) => (j || "" === e.trim() ? v.length : (0, e3.Ht)(v, e, R).length), [j, v, R]),
        _ = s.useCallback(
            (e) => {
                let n = e.target.value;
                ("" === c.trim() &&
                    "" !== n.trim() &&
                    o({
                        action: "GAME_SEARCH_SESSION_STARTED",
                        widgetEdited: t,
                        numCharacters: n.trim().length,
                        numResults: T(n),
                    }),
                    u(n),
                    (g.current = n));
            },
            [c, o, t, T],
        );
    return (0, l.jsx)(ed.Y, {
        ...r,
        onRequestOpen: () => {
            (o({ action: "PRESS_ADD_GAME", widgetEdited: t }), u(""), (g.current = ""));
        },
        onRequestClose: () => {
            (I(),
                o({
                    action: "GAME_SEARCH_SESSION_ENDED",
                    widgetEdited: t,
                    numCharacters: g.current.trim().length,
                    numResults: T(g.current),
                }));
        },
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, l.jsx)(eo.l, {
                className: ts.C2,
                "aria-label": A.intl.string(A.t.uqw8wK),
                children: (0, l.jsxs)(e4.iS, {
                    selectionMode: "single",
                    value: null,
                    onSelectionChange: (e) => {
                        null != e && (b(e), t(), I());
                    },
                    options: v,
                    matchSorterOptions: R,
                    customMatchSorter: j ? S : void 0,
                    children: [
                        (0, l.jsx)(e4.a3, {
                            label: A.intl.string(A.t["5h0QOP"]),
                            hideLabel: !0,
                            placeholder: A.intl.string(A.t["5h0QOP"]),
                            autoFocus: !0,
                            onQueryChange: _,
                        }),
                        (0, l.jsx)(e4.X2, { maxVisibleItems: 7, renderListItem: w }),
                    ],
                }),
            });
        },
        children: (e) => a(e),
    });
}
function td(e) {
    let { disabled: t, ...n } = e,
        i = s.useRef(null);
    return (0, l.jsx)(tr, {
        targetElementRef: i,
        position: "bottom",
        align: "center",
        ...n,
        children: (e) =>
            (0, l.jsx)(k.m, {
                text: A.intl.string(A.t.PYyENc),
                asContainer: !0,
                ariaHidden: !0,
                children: (0, l.jsx)(P.K, {
                    buttonRef: i,
                    variant: "secondary",
                    size: "sm",
                    icon: L.PlusMediumIcon,
                    "aria-label": A.intl.string(A.t.PYyENc),
                    disabled: t,
                    ...e,
                }),
            }),
    });
}
function to(e) {
    let t = s.useRef(null);
    return (0, l.jsx)(tr, {
        targetElementRef: t,
        position: "right",
        align: "top",
        ...e,
        children: (e) =>
            (0, l.jsx)(r.D, {
                innerRef: t,
                className: ts.cV,
                "aria-label": A.intl.string(A.t.PYyENc),
                ...e,
                children: (0, l.jsx)(eR.PlusLargeIcon, { color: "currentColor" }),
            }),
    });
}
var tc = n(61881);
let tu = s.createContext(null);
function tg(e) {
    let { widgetType: t, children: n } = e,
        a = (0, i.bG)([tc.A], () => {
            let e = tc.A.getPendingWidgets();
            if (null == e) return !1;
            let n = e.find((e) => e.type === t);
            if (null == n) return !1;
            let l = (0, H.cv)(t);
            return n.games.length > l;
        }),
        [r, d] = s.useState(a),
        o = s.useMemo(() => ({ expanded: r, setExpanded: d }), [r]);
    return (0, l.jsx)(tu.Provider, { value: o, children: n });
}
function tm() {
    let e = s.useContext(tu);
    if (null == e)
        throw Error("useGameWidgetExpandCollapse must be used within a GameWidgetExpandCollapseContextProvider");
    return e;
}
var tx = n(67438);
function tf(e) {
    let { widget: t } = e,
        n = (0, H.cv)(t.type),
        i = 1 === n,
        a = i ? A.intl.string(A.t["3FdPBT"]) : A.intl.format(A.t.W8K2GH, { maxGames: n });
    return (0, l.jsxs)("div", {
        className: i ? tx.O : tx.k,
        children: [
            i && (0, l.jsx)(to, { widget: t, widgetType: t.type }),
            (0, l.jsx)(D.E, { variant: "body-xs/normal", color: "text-subtle", children: a }),
        ],
    });
}
var th = n(683071),
    tI = n(312252);
function tj(e) {
    let { widgetType: t, gameCount: n } = e,
        i = (0, H.cv)(t);
    return n <= i
        ? null
        : (0, l.jsx)("div", {
              className: tI.l,
              children: (0, l.jsx)(th.w, {
                  type: "warning",
                  message: A.intl.formatToPlainString(A.t.Rv3wYq, { maxGames: i }),
                  role: "alert",
              }),
          });
}
var tp = n(132085),
    tE = n(192),
    tA = n(954165);
function tC(e) {
    let { onClick: t, expanded: n } = e;
    return (0, l.jsx)(r.D, {
        onClick: t,
        className: tA.x,
        "aria-expanded": n,
        children: (0, l.jsx)(D.E, {
            variant: "body-sm/medium",
            color: "none",
            children: n ? A.intl.string(A.t["6MwJo/"]) : A.intl.string(A.t.lBeKY2),
        }),
    });
}
var tb = n(148420);
function tv(e) {
    let { games: t, user: n, widgetType: i, ...a } = e,
        { registerItemRef: s, manageFocusOnDelete: r } = (0, e_.r)();
    return (0, l.jsx)("ul", {
        className: tb.h,
        children: t.map((e, t) =>
            (0, l.jsx)(
                "li",
                {
                    children: (0, l.jsx)(tp.A, {
                        index: t,
                        user: n,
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
function tN(e) {
    let { widgetType: t, allowEditing: n, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tE.r)(),
        r = s(t),
        { expanded: d, setExpanded: o } = tm(),
        c = d ? a : a.slice(0, 2),
        u = a.length > 2,
        g = (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(tv, { ...e, games: c }),
                u && (0, l.jsx)(tC, { expanded: d, onClick: () => o((e) => !e) }),
            ],
        });
    return n && !i
        ? (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)(tj, { widgetType: t, gameCount: a.length }),
                  (0, l.jsx)(e_.B, { emptyListFallbackRef: r, children: g }),
              ],
          })
        : g;
}
function tw(e) {
    let { user: t, widget: n, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e;
    return (0, l.jsx)(Y.A, {
        userId: t.id,
        widget: n,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            n.games.length > 0
                ? (0, l.jsx)(tN, {
                      user: t,
                      widgetType: n.type,
                      games: n.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, l.jsx)(tf, { widget: n }),
    });
}
function tS(e) {
    let { user: t, widget: n, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e,
        o = n.games[0];
    return (0, l.jsx)(Y.A, {
        userId: t.id,
        widget: n,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            null != o
                ? (0, l.jsx)(tp.A, {
                      user: t,
                      widgetType: n.type,
                      game: o,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, l.jsx)(tf, { widget: n }),
    });
}
var tR = n(793693);
function tT(e) {
    let { games: t, renderGame: n } = e;
    return (0, l.jsx)("ul", {
        className: tR.V,
        children: t.map((e, t) => (0, l.jsx)("li", { children: n(e, t) }, e.gameId)),
    });
}
var t_ = n(675816),
    ty = n(201438),
    tk = n(10974),
    tP = n(858808),
    tL = n(365611),
    tD = n(900850);
function tO(e) {
    let { index: t, widgetType: n, game: i, coverImageUrl: a, iconImageUrl: r, gameName: d, children: o } = e,
        { manageFocusOnReorder: c } = (0, e_.r)(),
        u = s.useRef(null);
    return (0, l.jsx)(eT.mG, {
        index: t,
        itemId: i.gameId,
        listType: n,
        itemType: "GAME_COVER",
        itemPreviewProps: { imageSrc: a, iconSrc: r, gameName: d, getWidth: () => u.current?.offsetWidth },
        "aria-label": A.intl.formatToPlainString(A.t["0dR3gw"], { positionNumber: t + 1 }),
        onReorder: (e, t) => (0, H.Un)(n, e, t),
        onEnd: () => c(i.gameId),
        className: tD.kL,
        dropBeforeClassName: tD.A,
        dropAfterClassName: tD.Ze,
        draggingClassName: tD.Id,
        children: (0, l.jsx)("div", { ref: u, className: tD.An, children: o }),
    });
}
function tG(e) {
    let {
            game: t,
            userId: n,
            widgetType: i,
            allowEditing: a,
            disableInteraction: s = !1,
            index: r,
            onRemoveGame: d,
            coverRef: o,
        } = e,
        { coverImageUrl: c, iconImageUrl: u, gameName: g, isLoading: m } = (0, ty.A)(t.gameId),
        { registerDragHandleRef: x } = (0, e_.r)(),
        f = a && !s,
        { isDragging: h } = (0, t_.V)((e) => ({ isDragging: e.isDragging() }));
    function I() {
        return (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(tk.A, {
                    imageSrc: c,
                    iconSrc: u,
                    gameName: g,
                    gameId: t.gameId,
                    userId: n,
                    disableInteraction: s,
                    className: (null == c && null == u) || s ? void 0 : tL.iL,
                    hideTooltip: h,
                    coverRef: o,
                }),
                f && (0, l.jsx)(eT.jV, { buttonRef: x(t.gameId), className: tD.BU }),
                f && (0, l.jsx)(tP.A, { game: t, widgetType: i, className: tD.vS, onRemove: () => d?.(t.gameId) }),
            ],
        });
    }
    return m
        ? (0, l.jsx)("div", { className: tL.mD })
        : f
          ? (0, l.jsx)(tO, {
                widgetType: i,
                index: r ?? 0,
                game: t,
                coverImageUrl: c,
                iconImageUrl: u,
                gameName: g,
                children: I(),
            })
          : (0, l.jsx)("div", { className: tD.kL, children: I() });
}
function tM(e) {
    let { games: t, userId: n, widgetType: i, allowEditing: a, disableInteraction: s } = e,
        { registerItemRef: r, manageFocusOnDelete: d } = (0, e_.r)();
    return (0, l.jsx)(tT, {
        games: t,
        renderGame: (e, t) =>
            (0, l.jsx)(tG, {
                index: t,
                game: e,
                userId: n,
                widgetType: i,
                allowEditing: a,
                disableInteraction: s,
                coverRef: r(e.gameId),
                onRemoveGame: d,
            }),
    });
}
function tF(e) {
    let { widgetType: t, allowEditing: n, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tE.r)(),
        r = s(t),
        { expanded: d, setExpanded: o } = tm(),
        c = d ? a : a.slice(0, 8),
        u = a.length > 8,
        g = (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(tM, { ...e, games: c }),
                u && (0, l.jsx)(tC, { expanded: d, onClick: () => o((e) => !e) }),
            ],
        });
    return n && !i
        ? (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)(tj, { widgetType: t, gameCount: a.length }),
                  (0, l.jsx)(e_.B, { emptyListFallbackRef: r, children: g }),
              ],
          })
        : g;
}
function tU(e) {
    let { user: t, widget: n, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e;
    return (0, l.jsx)(Y.A, {
        userId: t.id,
        widget: n,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            n.games.length > 0
                ? (0, l.jsx)(tF, {
                      userId: t.id,
                      widgetType: n.type,
                      games: n.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, l.jsx)(tf, { widget: n }),
    });
}
function tX(e) {
    let { user: t, widget: n, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e;
    return (0, l.jsx)(Y.A, {
        userId: t.id,
        widget: n,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            n.games.length > 0
                ? (0, l.jsx)(tF, {
                      userId: t.id,
                      widgetType: n.type,
                      games: n.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, l.jsx)(tf, { widget: n }),
    });
}
var tH = n(646514),
    tK = n(875620);
function tW(e) {
    let { gameId: t, userId: n, onClick: a } = e,
        { coverImageUrl: s, iconImageUrl: d, gameName: o, isLoading: c } = (0, ty.A)(t),
        u = (0, i.bG)([tc.A], () => tc.A.suggestedFetchIsLoading),
        g = A.intl.formatToPlainString(A.t["3mb1s5"], { game: o });
    return c || u
        ? (0, l.jsx)("div", { className: tL.mD })
        : (0, l.jsx)(k.m, {
              text: g,
              ariaHidden: !0,
              children: (0, l.jsxs)(r.D, {
                  className: tK.c9,
                  onClick: a,
                  "aria-label": g,
                  children: [
                      (0, l.jsx)(tk.A, {
                          className: tK.Iv,
                          imageSrc: s,
                          iconSrc: d,
                          gameName: o,
                          gameId: t,
                          userId: n,
                          disableInteraction: !0,
                      }),
                      (0, l.jsx)(eR.PlusLargeIcon, { size: "md", className: tK.Xv, color: tH.A.colors.WHITE }),
                  ],
              }),
          });
}
function tV(e) {
    let { userId: t, widgetType: n, ...i } = e,
        { games: a, onAddGame: r } = (0, ta.S)(n),
        { setExpanded: d } = tm(),
        { trackUserProfileEditAction: o } = (0, X.NJ)(),
        c = s.useCallback(
            (e) => {
                (r(e),
                    d(!0),
                    (0, H.ew)({ widgetType: n, game: { gameId: e } }),
                    o({ action: "GAME_ADDED", gameId: e, widgetEdited: n }));
            },
            [r, n, o, d],
        );
    return (0, l.jsx)(eX.A, {
        ...i,
        children: (0, l.jsx)("ul", {
            className: tK.Vg,
            children: a.map((e) => {
                let { gameId: n } = e;
                return (0, l.jsx)("li", { children: (0, l.jsx)(tW, { onClick: () => c(n), userId: t, gameId: n }) }, n);
            }),
        }),
    });
}
var tY = n(870961);
function tB(e) {
    let { widget: t, ...n } = e;
    switch (t.type) {
        case _.x.FAVORITE_GAMES:
            return (0, l.jsx)(tS, { widget: t, ...n });
        case _.x.CURRENT_GAMES:
            return (0, l.jsx)(tw, { widget: t, ...n });
        case _.x.WANT_TO_PLAY_GAMES:
            return (0, l.jsx)(tX, { widget: t, ...n });
        case _.x.PLAYED_GAMES:
            return (0, l.jsx)(tU, { widget: t, ...n });
        default:
            return null;
    }
}
function tz(e) {
    let { widget: t, user: n, allowEditing: i, disableInteraction: a, ...r } = e,
        { setExpanded: d } = tm(),
        { shouldShowSuggestions: o, handleDismissSuggestions: c } = (function (e) {
            let [t, n] = s.useState(!1),
                l = W(e.type),
                i = (0, H.uA)(e);
            return {
                shouldShowSuggestions: !l && !t && !i,
                handleDismissSuggestions: s.useCallback(() => {
                    n(!0);
                }, []),
            };
        })(t),
        u = i && !a,
        g = u && o,
        m = (0, H.L)(t),
        x = (0, H.FM)(t, { showEditingControls: u }),
        f = (0, H.uA)(t),
        h = 1 === (0, H.cv)(t.type);
    return (0, l.jsx)(tB, {
        widget: t,
        user: n,
        allowEditing: i,
        disableInteraction: a,
        headerTitle: m,
        headerSubtitle: x,
        headerActionButtons:
            u && !h
                ? [
                      (0, l.jsx)(
                          td,
                          { disabled: f, widgetType: t.type, widget: t, onAddGame: () => d(!0) },
                          `${t.type}-browse-games-popout`,
                      ),
                  ]
                : void 0,
        trailingContent: g && (0, l.jsx)(tV, { userId: n.id, widgetType: t.type, onDismiss: c, className: tY.r }),
        ...r,
    });
}
function tq(e) {
    let { widget: t, ...n } = e;
    return (0, l.jsx)(tg, { widgetType: t.type, children: (0, l.jsx)(tz, { widget: t, ...n }) });
}
function tQ(e) {
    let { widget: t, ...n } = e;
    return (0, i.bG)([a.A], () => a.A.getApplication(t.applicationId)?.conjureProjectId != null, [t.applicationId]) &&
        !0 !== n.disableInteraction
        ? (0, l.jsx)(R.A, {
              widget: t,
              ...n,
              className: b,
              trailingContent: (0, l.jsx)(v, {
                  user: n.user,
                  applicationId: t.applicationId,
                  guildId: n.guildId ?? null,
              }),
          })
        : (0, l.jsx)(R.A, { widget: t, ...n });
}
function tJ(e) {
    let { widget: t, ...n } = e;
    return t instanceof N.R
        ? (0, l.jsx)(tQ, { widget: t, ...n })
        : (0, S.fu)(t)
          ? (0, l.jsx)(tq, { widget: t, ...n })
          : t instanceof w.kM
            ? (0, l.jsx)(e7, { widget: t, ...n })
            : null;
}
