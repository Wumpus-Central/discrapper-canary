n.d(t, { A: () => q });
var l = n(477900),
    i = n(582128),
    r = n(855986),
    a = n(654107),
    s = n(652896),
    o = n(40056),
    u = n(771011),
    c = n(616356),
    d = n(495867),
    m = n(287809),
    p = n(174100),
    g = n(310685),
    f = n(721326),
    h = n(317097),
    A = n(193885),
    x = n(789645),
    v = n(265872),
    E = n(866665),
    C = n(408278),
    j = n(581925),
    I = n(935063),
    S = n(79800),
    b = n(123292),
    y = n(43990),
    _ = n(775602),
    N = n(734057),
    w = n(562153),
    R = n(382730),
    k = n(466754),
    T = n(554146),
    D = n(43105),
    L = n(263775),
    M = n(461782),
    O = n(49999),
    P = n(461571),
    G = n(792996),
    V = n(507551);
let F = T.M.STREAM_DRAWING_VIEWER_EDUCATION_POPOVER,
    H = "stream-drawing-education";
function U(e) {
    let { streamKey: t, targetElementRef: n, disabled: a, children: o } = e,
        { ownerId: u } = (0, s.Iy)(t),
        d = (0, p.BC)(t),
        g = (0, r.bG)(
            [m.default, c.A, k.A],
            () => {
                let e = m.default.getCurrentUser()?.id;
                return null != e && e !== u && c.A.getViewerIds(t).includes(e) && k.A.isStreamDrawingAllowed(t);
            },
            [t, u],
        ),
        f = i.useContext(M.vG),
        { onPreventIdle: h, onAllowIdle: A } = i.useContext(M.k3),
        [x, v] = (0, L.kn)(d && g && !f && !a ? [F] : [], {
            groupName: O.m.MAIN_VIEW_TOOLTIPS,
            bypassAutoDismiss: !0,
            deduplicateImpressions: !0,
        }),
        E = x === F;
    return (
        i.useEffect(() => {
            if (E) return (h(H), () => A(H));
        }, [E, h, A]),
        i.useEffect(() => {
            let e = n.current;
            if (!E || null == e) return;
            let t = () => v(O.i.INDIRECT_ACTION);
            return (e.addEventListener("click", t, !0), () => e.removeEventListener("click", t, !0));
        }, [E, v, n]),
        (0, l.jsxs)(l.Fragment, {
            children: [
                o(E),
                E
                    ? (0, l.jsx)(D.A, {
                          targetElementRef: n,
                          position: "top",
                          alignmentStrategy: "trigger-center",
                          title: G.intl.string(P.default.SdXXOA),
                          body: G.intl.string(P.default.RIanNU),
                          badge: "new",
                          graphic: { type: "image", src: V.A },
                          onRequestClose: (e) => {
                              ("user:explicit" === e || "user:escape" === e) && v(O.i.USER_DISMISS);
                          },
                      })
                    : null,
            ],
        })
    );
}
var z = n(307731),
    W = n(269049);
let $ = i.lazy(() => Promise.resolve().then(n.bind(n, 577383))),
    B = i.createContext(null);
function K(e) {
    return (0, l.jsxs)("span", {
        className: W.N$,
        children: [
            (0, l.jsx)(A.PaintbrushThinIcon, { ...e }),
            (0, l.jsx)("span", { className: W.OE, "aria-hidden": !0 }),
        ],
    });
}
function Y(e) {
    let t = i.useContext(B);
    return (0, l.jsxs)("span", {
        className: W.u7,
        "aria-hidden": !0,
        children: [
            (0, l.jsx)("span", {
                className: W.kI,
                children: null == t ? (0, l.jsx)(A.PaintbrushThinIcon, { ...e }) : i.cloneElement(t, e),
            }),
            (0, l.jsx)("span", { className: W.N_, children: (0, l.jsx)(x.XSmallIcon, { ...e }) }),
        ],
    });
}
function X(e) {
    let {
        buttonRef: t,
        icon: n,
        label: i,
        selected: r,
        disabled: a,
        expanded: s,
        pickerOpen: o,
        showTooltip: u,
        renderPopout: c,
        onRequestClose: d,
        onOpenPicker: m,
        onClick: p,
    } = e;
    return (0, l.jsx)(v.Y, {
        targetElementRef: t,
        shouldShow: o,
        onRequestClose: d,
        position: "top",
        align: "center",
        renderPopout: c,
        children: () =>
            (0, l.jsx)(E.m, {
                shouldShow: u,
                delay: 150,
                text: i,
                asContainer: !0,
                children: (0, l.jsx)(C.K, {
                    buttonRef: t,
                    icon: n,
                    size: "sm",
                    disabled: a,
                    tabIndex: s ? 0 : -1,
                    variant: r ? "overlay-primary" : "overlay-secondary",
                    "aria-pressed": r,
                    "aria-expanded": o,
                    "aria-haspopup": "dialog",
                    "aria-label": i,
                    onContextMenu: (e) => {
                        (e.preventDefault(), e.stopPropagation(), m());
                    },
                    onClick: p,
                }),
            }),
    });
}
function Z(e) {
    let { streamKey: t, connection: n, avatarColor: a, disabled: o = !1, zoomed: u = !1, disallowed: c = !1 } = e,
        d = (0, r.bG)([k.A], () => k.A.getActiveStreamKey() === t),
        {
            rootRef: p,
            entryRef: g,
            id: A,
            picker: x,
            setPicker: v,
            expanded: T,
            close: D,
            resetCollapse: L,
            onFocus: O,
            onBlur: V,
            onEscape: F,
            onEntryPointerDown: H,
            onEntryPointerCancel: Z,
            onEntryClick: Q,
        } = (function (e) {
            let { pressed: t, disabled: n, onToggleMode: l } = e,
                [r, a] = i.useState(t),
                [s, o] = i.useState(t),
                [u, c] = i.useState(null),
                [d, m] = i.useState(!1),
                [p, g] = i.useState(!1),
                [f, h] = i.useReducer((e) => e + 1, 0);
            r !== t && (a(t), o(t), c(null));
            let A = i.useRef(null),
                x = i.useRef(null),
                v = i.useRef(_.Ay.keyboardModeEnabled),
                E = i.useRef(!1),
                C = i.useRef(!1),
                j = i.useId(),
                { onPreventIdle: I, onAllowIdle: S } = i.useContext(M.k3),
                b = t && (s || null != u) && !n,
                y = d || p || null != u,
                N = i.useCallback(() => c(null), []);
            return (
                i.useEffect(() => {
                    if (!b || y) return;
                    let e = window.setTimeout(() => o(!1), 1500);
                    return () => window.clearTimeout(e);
                }, [b, y, f]),
                i.useEffect(() => {
                    let e = A.current;
                    if (null == e) return;
                    let l = e.ownerDocument,
                        i = l.defaultView;
                    function r(e) {
                        "touch" !== e.pointerType && (m(!0), t && !n && o(!0));
                    }
                    function a() {
                        m(!1);
                    }
                    function s(t) {
                        e.contains(t.target) || m(!1);
                    }
                    function u(e) {
                        ((v.current = !1), g(!1), s(e));
                    }
                    function c(t) {
                        !t.altKey &&
                            !t.ctrlKey &&
                            !t.metaKey &&
                            [
                                "Tab",
                                "ArrowLeft",
                                "ArrowRight",
                                "ArrowUp",
                                "ArrowDown",
                                "Home",
                                "End",
                                "Enter",
                                " ",
                                "Escape",
                            ].includes(t.key) &&
                            ((v.current = !0), g(e.contains(l.activeElement)));
                    }
                    function d() {
                        (m(!1), g(!1));
                    }
                    return (
                        e.addEventListener("pointerenter", r),
                        e.addEventListener("pointerleave", a),
                        l.addEventListener("pointerdown", u, !0),
                        l.addEventListener("keydown", c, !0),
                        l.addEventListener("pointerover", s, !0),
                        l.addEventListener("gotpointercapture", s, !0),
                        i?.addEventListener("blur", d),
                        () => {
                            (e.removeEventListener("pointerenter", r),
                                e.removeEventListener("pointerleave", a),
                                l.removeEventListener("pointerdown", u, !0),
                                l.removeEventListener("keydown", c, !0),
                                l.removeEventListener("pointerover", s, !0),
                                l.removeEventListener("gotpointercapture", s, !0),
                                i?.removeEventListener("blur", d));
                        }
                    );
                }, [t, n]),
                i.useEffect(() => {
                    if (!d) return;
                    let e = `stream-drawing-hover-${j}`;
                    return (I(e), () => S(e));
                }, [d, j, I, S]),
                i.useEffect(() => {
                    if (!b) return;
                    let e = `stream-drawing-${j}`;
                    return (I(e), () => S(e));
                }, [b, j, I, S]),
                {
                    rootRef: A,
                    entryRef: x,
                    id: j,
                    picker: u,
                    setPicker: c,
                    expanded: b,
                    close: N,
                    resetCollapse: h,
                    onFocus(e) {
                        let n = v.current && e.currentTarget.contains(e.target);
                        (g(n), n && t && !E.current && o(!0));
                    },
                    onBlur(e) {
                        g(v.current && e.currentTarget.contains(e.relatedTarget));
                    },
                    onEscape: (e) =>
                        "Escape" === e.key &&
                        !!t &&
                        (e.preventDefault(),
                        e.stopPropagation(),
                        null != u ? N() : (b || l(), o(!1), (E.current = !0), x.current?.focus(), (E.current = !1)),
                        !0),
                    onEntryPointerDown() {
                        C.current = t && !b;
                    },
                    onEntryPointerCancel() {
                        C.current = !1;
                    },
                    onEntryClick() {
                        N();
                        let e = C.current;
                        ((C.current = !1), t && (!b || e) ? (o(!0), h()) : (o(!t), l()));
                    },
                }
            );
        })({ pressed: d, disabled: o, onToggleMode: () => (0, f.WX)(t) }),
        q = i.useRef(null),
        J = i.useRef(null),
        ee = i.useRef(null),
        { guildId: et, channelId: en, ownerId: el } = (0, s.Iy)(t),
        ei = (0, r.bG)([m.default], () => m.default.getUser(el), [el]),
        er = w.Ay.useName(et, en, ei),
        ea = (0, r.bG)([N.A], () => N.A.getChannel(en), [en]),
        es = (0, r.bG)([k.A], () => k.A.getSelectedTool()),
        eo = (0, r.bG)([k.A], () => k.A.getEmoji()),
        eu = (0, r.bG)([k.A], () => k.A.getColor()),
        ec = null == eu ? a : (0, h.Hl)(eu),
        ed = P.default.SdXXOA;
    (d && (ed = P.default.InWDv7), T && (ed = P.default.EqYF6z));
    let em = G.intl.string(ed),
        ep = em;
    (o && (ep = G.intl.string(u ? P.default["98MNI1"] : P.default.vql1fM)),
        c && (ep = G.intl.formatToPlainString(P.default.MNzZ94, { username: er })));
    let eg = (0, r.bG)([_.Ay], () => _.Ay.useReducedMotion),
        ef = G.intl.string(P.default.MG75to),
        eh = G.intl.string(P.default["7haKYj"]),
        eA = G.intl.string(P.default["eVN92/"]),
        ex = i.useMemo(() => {
            let e = (0, R.W)(eo, !eg);
            return null == e
                ? j.StampIcon
                : function () {
                      return (0, l.jsx)("img", { src: e, className: W.M7, alt: "" });
                  };
        }, [eo, eg]),
        ev = i.useMemo(() => {
            if (!d) return null;
            let e = { pencil: K, stamp: ex, ping: I.AtIcon };
            return i.createElement(e[es]);
        }, [d, es, ex]);
    function eE(e, l) {
        d && !o && null != n && (0, f.cW)(t, { tool: e, ...(null == l ? {} : { emoji: l }) });
    }
    return (
        i.useLayoutEffect(() => {
            p.current?.style.setProperty("--custom-stream-drawing-stroke-color", ec);
        }, [p, ec]),
        (0, l.jsxs)("div", {
            ref: p,
            role: "toolbar",
            "aria-label": G.intl.string(P.default.SdXXOA),
            className: W.ne,
            "data-expanded": T,
            onFocus: O,
            onBlur: V,
            onClickCapture: L,
            onClick: (e) => e.stopPropagation(),
            onPointerDown: (e) => {
                0 === e.button && e.stopPropagation();
            },
            onPointerUp: (e) => e.stopPropagation(),
            onMouseDown: (e) => {
                0 === e.button && e.stopPropagation();
            },
            onMouseUp: (e) => {
                e.currentTarget.contains(e.target) && e.stopPropagation();
            },
            onDoubleClick: (e) => e.stopPropagation(),
            onKeyDown: (e) => {
                if (F(e)) return;
                let t = [q.current, J.current, ee.current, g.current].filter(
                        (e) => null != e && !e.disabled && -1 !== e.tabIndex,
                    ),
                    n = t.indexOf(e.target);
                if (n < 0) return;
                let l = 0;
                if (
                    ("ArrowLeft" === e.key && (l = -1),
                    "ArrowRight" === e.key && (l = 1),
                    0 === l && "Home" !== e.key && "End" !== e.key)
                )
                    return;
                (e.preventDefault(), e.stopPropagation());
                let i = (n + l + t.length) % t.length;
                ("Home" === e.key && (i = 0), "End" === e.key && (i = t.length - 1), t[i]?.focus());
            },
            children: [
                (0, l.jsxs)("div", {
                    id: `${A}-tools`,
                    className: W.Yl,
                    "data-expanded": T,
                    "aria-hidden": !T,
                    children: [
                        (0, l.jsx)(X, {
                            buttonRef: q,
                            icon: K,
                            label: ef,
                            selected: d && "pencil" === es,
                            disabled: o || null == n,
                            expanded: T,
                            pickerOpen: "color" === x,
                            showTooltip: T && null == x,
                            onRequestClose: D,
                            onOpenPicker: () => {
                                (eE("pencil"), v("color"));
                            },
                            renderPopout: () =>
                                (0, l.jsx)(S.H7, {
                                    value: (0, h.LX)(ec),
                                    onChange: (e) => {
                                        null != n && (0, f.cW)(t, { color: e });
                                    },
                                    footer: (0, l.jsxs)("div", {
                                        className: W.XR,
                                        children: [
                                            (0, l.jsx)(b.Q, {
                                                text: G.intl.string(P.default.Fr1ZLG),
                                                onClick: (e) => {
                                                    (e.stopPropagation(), null != n && (0, f.cW)(t, { color: void 0 }));
                                                },
                                            }),
                                            (0, l.jsx)(y.$, {
                                                text: G.intl.string(P.default["3Kpyww"]),
                                                size: "sm",
                                                variant: "primary",
                                                onClick: (e) => {
                                                    (e.stopPropagation(), D());
                                                },
                                            }),
                                        ],
                                    }),
                                }),
                            onClick: (e) => {
                                (e.stopPropagation(),
                                    "pencil" !== es ? (eE("pencil"), D()) : v("color" === x ? null : "color"));
                            },
                        }),
                        (0, l.jsx)(X, {
                            buttonRef: J,
                            icon: ex,
                            label: eh,
                            selected: d && "stamp" === es,
                            disabled: o || null == n,
                            expanded: T,
                            pickerOpen: "emoji" === x,
                            showTooltip: T && null == x,
                            onRequestClose: D,
                            onOpenPicker: () => {
                                (eE("stamp"), v("emoji"));
                            },
                            renderPopout: () =>
                                (0, l.jsx)(i.Suspense, {
                                    fallback: null,
                                    children: (0, l.jsx)($, {
                                        channel: ea,
                                        guildId: et ?? void 0,
                                        pickerIntention: z.EmojiIntention.CHAT,
                                        closePopout: D,
                                        onSelectEmoji: (e) => {
                                            let { emoji: t } = e;
                                            null != t &&
                                                (eE(
                                                    "stamp",
                                                    null != t.id
                                                        ? { id: t.id, animated: t.animated ?? !1 }
                                                        : { unicode: t.surrogates },
                                                ),
                                                D());
                                        },
                                    }),
                                }),
                            onClick: (e) => {
                                (e.stopPropagation(),
                                    null == eo
                                        ? v("emoji" === x ? null : "emoji")
                                        : "stamp" !== es
                                          ? (eE("stamp"), D())
                                          : v("emoji" === x ? null : "emoji"));
                            },
                        }),
                        (0, l.jsx)(E.m, {
                            shouldShow: T && null == x,
                            delay: 150,
                            text: eA,
                            ariaHidden: !0,
                            asContainer: !0,
                            children: (0, l.jsx)(C.K, {
                                buttonRef: ee,
                                icon: I.AtIcon,
                                size: "sm",
                                disabled: o || null == n,
                                tabIndex: T ? 0 : -1,
                                variant: d && "ping" === es ? "overlay-primary" : "overlay-secondary",
                                "aria-pressed": d && "ping" === es,
                                "aria-label": eA,
                                onClick: (e) => {
                                    (e.stopPropagation(), eE("ping"), D());
                                },
                            }),
                        }),
                    ],
                }),
                (0, l.jsx)(U, {
                    streamKey: t,
                    targetElementRef: g,
                    disabled: o || null == n || null != x || d,
                    children: (e) =>
                        (0, l.jsx)(E.m, {
                            text: ep,
                            position: "top",
                            delay: 150,
                            shouldShow: null == x && !e,
                            ariaHidden: !o,
                            asContainer: !0,
                            children: (0, l.jsx)(B.Provider, {
                                value: ev,
                                children: (0, l.jsx)(C.K, {
                                    buttonRef: g,
                                    icon: Y,
                                    size: "sm",
                                    variant: d ? "overlay-primary" : "overlay-secondary",
                                    disabled: o,
                                    "aria-pressed": d,
                                    "aria-expanded": T,
                                    "aria-controls": `${A}-tools`,
                                    "aria-label": em,
                                    onPointerDown: H,
                                    onPointerCancel: Z,
                                    onClick: (e) => {
                                        (e.stopPropagation(), Q());
                                    },
                                }),
                            }),
                        }),
                }),
            ],
        })
    );
}
var Q = n(652215);
function q(e) {
    let { streamKey: t } = e,
        { zoomLevel: n, minZoom: h } = i.useContext(o.e9),
        A = n > h,
        x = (0, g.TC)((0, s.Iy)(t).channelId, "FocusedStreamTile"),
        v = (0, p.BC)(t),
        E = (0, r.bG)([k.A], () => k.A.isStreamDrawingAllowed(t), [t]),
        C = x && v,
        j = (0, r.bG)(
            [c.A],
            () => {
                let e = c.A.getActiveStreamForStreamKey(t);
                return null != e && e.state !== Q.XYD.ENDED && e.state !== Q.XYD.FAILED;
            },
            [t],
        ),
        I = (0, r.bG)([u.A], () => null != u.A.getGuestStreamKey()),
        S = (0, r.bG)([d.A], () => d.A.getRTCConnection()),
        b = (0, r.bG)([m.default], () => m.default.getCurrentUser()),
        y = (0, a.Ay)(b?.getAvatarURL(null, 80), "#ffffff", !1);
    return (i.useEffect(() => {
        function e() {
            k.A.getActiveStreamKey() === t && (0, f.w3)(null);
        }
        return ((C && j && !A && E) || e(), e);
    }, [C, j, t, A, E]),
    C && j)
        ? (0, l.jsx)(
              Z,
              {
                  streamKey: t,
                  connection: S ?? null,
                  avatarColor: y,
                  disabled: I || A || !E,
                  zoomed: A,
                  disallowed: !E,
              },
              I || A || !E ? "disabled" : "enabled",
          )
        : null;
}
