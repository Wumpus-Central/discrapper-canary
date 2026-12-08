n.d(t, { A: () => J });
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
    b = n(79800),
    S = n(123292),
    y = n(43990),
    _ = n(775602),
    N = n(734057),
    w = n(562153),
    R = n(382730),
    k = n(466754),
    T = n(524942),
    D = n(554146),
    L = n(43105),
    M = n(263775),
    P = n(461782),
    O = n(49999),
    G = n(461571),
    V = n(792996),
    F = n(507551);
let H = D.M.STREAM_DRAWING_VIEWER_EDUCATION_POPOVER,
    U = "stream-drawing-education";
function z(e) {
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
        f = i.useContext(P.vG),
        { onPreventIdle: h, onAllowIdle: A } = i.useContext(P.k3),
        [x, v] = (0, M.kn)(d && g && !f && !a ? [H] : [], {
            groupName: O.m.MAIN_VIEW_TOOLTIPS,
            bypassAutoDismiss: !0,
            deduplicateImpressions: !0,
        }),
        E = x === H;
    return (
        i.useEffect(() => {
            if (E) return (h(U), () => A(U));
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
                    ? (0, l.jsx)(L.A, {
                          targetElementRef: n,
                          position: "top",
                          alignmentStrategy: "trigger-center",
                          title: V.intl.string(G.default.SdXXOA),
                          body: V.intl.string(G.default.RIanNU),
                          badge: "new",
                          graphic: { type: "image", src: F.A },
                          onRequestClose: (e) => {
                              ("user:explicit" === e || "user:escape" === e) && v(O.i.USER_DISMISS);
                          },
                      })
                    : null,
            ],
        })
    );
}
var W = n(307731),
    $ = n(269049);
let K = i.lazy(() => Promise.resolve().then(n.bind(n, 577383))),
    B = i.createContext(null);
function Y(e) {
    return (0, l.jsxs)("span", {
        className: $.N$,
        children: [
            (0, l.jsx)(A.PaintbrushThinIcon, { ...e }),
            (0, l.jsx)("span", { className: $.OE, "aria-hidden": !0 }),
        ],
    });
}
function Z(e) {
    let t = i.useContext(B);
    return (0, l.jsxs)("span", {
        className: $.u7,
        "aria-hidden": !0,
        children: [
            (0, l.jsx)("span", {
                className: $.kI,
                children: null == t ? (0, l.jsx)(A.PaintbrushThinIcon, { ...e }) : i.cloneElement(t, e),
            }),
            (0, l.jsx)("span", { className: $.N_, children: (0, l.jsx)(x.XSmallIcon, { ...e }) }),
        ],
    });
}
function X(e) {
    let {
        buttonRef: t,
        icon: n,
        label: i,
        hotkey: r,
        selected: a,
        disabled: s,
        expanded: o,
        pickerOpen: u,
        showTooltip: c,
        renderPopout: d,
        onRequestClose: m,
        onOpenPicker: p,
        onClick: g,
    } = e;
    return (0, l.jsx)(v.Y, {
        targetElementRef: t,
        shouldShow: u,
        onRequestClose: m,
        position: "top",
        align: "center",
        renderPopout: d,
        children: () =>
            (0, l.jsx)(E.m, {
                shouldShow: c,
                delay: 150,
                text: i,
                keyboardShortcut: r,
                ariaHidden: !0,
                asContainer: !0,
                children: (0, l.jsx)(C.K, {
                    buttonRef: t,
                    icon: n,
                    size: "sm",
                    disabled: s,
                    tabIndex: o ? 0 : -1,
                    variant: a ? "overlay-primary" : "overlay-secondary",
                    "aria-pressed": a,
                    "aria-expanded": u,
                    "aria-haspopup": "dialog",
                    "aria-label": i,
                    onContextMenu: (e) => {
                        (e.preventDefault(), e.stopPropagation(), p());
                    },
                    onClick: g,
                }),
            }),
    });
}
function Q(e) {
    let { streamKey: t, connection: n, avatarColor: a, disabled: o = !1, zoomed: u = !1, disallowed: c = !1 } = e,
        d = (0, r.bG)([k.A], () => k.A.getActiveStreamKey() === t),
        {
            rootRef: p,
            entryRef: g,
            id: A,
            picker: x,
            setPicker: v,
            openPickerWithKeyboard: D,
            expanded: L,
            close: M,
            resetCollapse: O,
            onFocus: F,
            onBlur: H,
            onEscape: U,
            onEntryPointerDown: Q,
            onEntryPointerCancel: q,
            onEntryClick: J,
        } = (function (e) {
            let { pressed: t, disabled: n, onToggleMode: l } = e,
                [r, a] = i.useState(t),
                [s, o] = i.useState(t),
                [u, c] = i.useState(null),
                d = i.useRef(null),
                [m, p] = i.useState(!1),
                [g, f] = i.useState(!1),
                [h, A] = i.useReducer((e) => e + 1, 0);
            r !== t && (a(t), o(t), c(null));
            let x = i.useRef(null),
                v = i.useRef(null),
                E = i.useRef(_.Ay.keyboardModeEnabled),
                C = i.useRef(!1),
                j = i.useRef(!1),
                I = i.useId(),
                { onPreventIdle: b, onAllowIdle: S } = i.useContext(P.k3),
                y = t && (s || null != u) && !n,
                N = m || g || null != u,
                w = i.useCallback(() => c(null), []),
                R = i.useCallback(() => {
                    let e = d.current;
                    null != e && (e.window.cancelAnimationFrame(e.id), (d.current = null));
                }, []);
            i.useEffect(() => R, [t, R]);
            let k = i.useCallback(
                (e, t) => {
                    let n = t?.ownerDocument.defaultView;
                    null != n &&
                        (R(),
                        (E.current = !0),
                        o(!0),
                        (d.current = {
                            window: n,
                            id: n.requestAnimationFrame(() => {
                                ((d.current = null), t?.focus(), c(e));
                            }),
                        }));
                },
                [R],
            );
            return (
                i.useEffect(() => {
                    if (!y || N) return;
                    let e = window.setTimeout(() => o(!1), 1500);
                    return () => window.clearTimeout(e);
                }, [y, N, h]),
                i.useEffect(() => {
                    let e = x.current;
                    if (null == e) return;
                    let l = e.ownerDocument,
                        i = l.defaultView;
                    function r(e) {
                        "touch" !== e.pointerType && (p(!0), t && !n && o(!0));
                    }
                    function a() {
                        p(!1);
                    }
                    function s(t) {
                        e.contains(t.target) || p(!1);
                    }
                    function u(e) {
                        ((E.current = !1), f(!1), s(e));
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
                            ((E.current = !0), f(e.contains(l.activeElement)));
                    }
                    function d() {
                        (p(!1), f(!1));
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
                    if (!m) return;
                    let e = `stream-drawing-hover-${I}`;
                    return (b(e), () => S(e));
                }, [m, I, b, S]),
                i.useEffect(() => {
                    if (!y) return;
                    let e = `stream-drawing-${I}`;
                    return (b(e), () => S(e));
                }, [y, I, b, S]),
                {
                    rootRef: x,
                    entryRef: v,
                    id: I,
                    picker: u,
                    setPicker: c,
                    openPickerWithKeyboard: k,
                    expanded: y,
                    close: w,
                    resetCollapse: A,
                    onFocus(e) {
                        let n = E.current && e.currentTarget.contains(e.target);
                        (f(n), n && t && !C.current && o(!0));
                    },
                    onBlur(e) {
                        f(E.current && e.currentTarget.contains(e.relatedTarget));
                    },
                    onEscape: (e) =>
                        "Escape" === e.key &&
                        !!t &&
                        (e.preventDefault(),
                        e.stopPropagation(),
                        null != u ? w() : (y || l(), o(!1), (C.current = !0), v.current?.focus(), (C.current = !1)),
                        !0),
                    onEntryPointerDown() {
                        j.current = t && !y;
                    },
                    onEntryPointerCancel() {
                        j.current = !1;
                    },
                    onEntryClick() {
                        w();
                        let e = j.current;
                        ((j.current = !1), t && (!y || e) ? (o(!0), A()) : (o(!t), l()));
                    },
                }
            );
        })({ pressed: d, disabled: o, onToggleMode: () => (0, f.WX)(t) }),
        ee = i.useRef(null),
        et = i.useRef(null),
        en = i.useRef(null),
        { guildId: el, channelId: ei, ownerId: er } = (0, s.Iy)(t),
        ea = (0, r.bG)([m.default], () => m.default.getUser(er), [er]),
        es = w.Ay.useName(el, ei, ea),
        eo = (0, r.bG)([N.A], () => N.A.getChannel(ei), [ei]),
        eu = (0, r.bG)([k.A], () => k.A.getSelectedTool()),
        ec = (0, r.bG)([k.A], () => k.A.getEmoji()),
        ed = (0, r.bG)([k.A], () => k.A.getColor()),
        em = null == ed ? a : (0, h.Hl)(ed),
        ep = G.default.SdXXOA;
    (d && (ep = G.default.InWDv7), L && (ep = G.default.EqYF6z));
    let eg = V.intl.string(ep),
        ef = eg;
    (o && (ef = V.intl.string(u ? G.default["98MNI1"] : G.default.vql1fM)),
        c && (ef = V.intl.formatToPlainString(G.default.MNzZ94, { username: es })));
    let eh = (0, r.bG)([_.Ay], () => _.Ay.useReducedMotion),
        eA = V.intl.string(G.default.MG75to),
        ex = V.intl.string(G.default["7haKYj"]),
        ev = V.intl.string(G.default["eVN92/"]),
        eE = i.useMemo(() => {
            let e = (0, R.W)(ec, !eh);
            return null == e
                ? j.StampIcon
                : function () {
                      return (0, l.jsx)("img", { src: e, className: $.M7, alt: "" });
                  };
        }, [ec, eh]),
        eC = i.useMemo(() => {
            if (!d) return null;
            let e = { pencil: Y, stamp: eE, ping: I.AtIcon };
            return i.createElement(e[eu]);
        }, [d, eu, eE]);
    function ej(e, l) {
        d && !o && null != n && (0, f.cW)(t, { tool: e, ...(null == l ? {} : { emoji: l }) });
    }
    return (
        i.useLayoutEffect(() => {
            p.current?.style.setProperty("--custom-stream-drawing-stroke-color", em);
        }, [p, em]),
        i.useEffect(() => {
            function e(e) {
                e.streamKey === t &&
                    e.ownerDocument === p.current?.ownerDocument &&
                    d &&
                    !o &&
                    null != n &&
                    D("emoji", et.current);
            }
            return (
                f.vZ.subscribe("OPEN_STAMP_PICKER", e),
                () => {
                    f.vZ.unsubscribe("OPEN_STAMP_PICKER", e);
                }
            );
        }, [t, p, d, o, n, D]),
        (0, l.jsxs)("div", {
            ref: p,
            role: "toolbar",
            "aria-label": V.intl.string(G.default.SdXXOA),
            className: $.ne,
            "data-expanded": L,
            onFocus: F,
            onBlur: H,
            onClickCapture: O,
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
                if (U(e)) return;
                let t = [ee.current, et.current, en.current, g.current].filter(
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
                    className: $.Yl,
                    "data-expanded": L,
                    "aria-hidden": !L,
                    children: [
                        (0, l.jsx)(X, {
                            buttonRef: ee,
                            icon: Y,
                            label: eA,
                            hotkey: T.U.find((e) => {
                                let { tool: t } = e;
                                return "pencil" === t;
                            })?.hotkey,
                            selected: d && "pencil" === eu,
                            disabled: o || null == n,
                            expanded: L,
                            pickerOpen: "color" === x,
                            showTooltip: L && null == x,
                            onRequestClose: M,
                            onOpenPicker: () => {
                                (ej("pencil"), v("color"));
                            },
                            renderPopout: () =>
                                (0, l.jsx)(b.H7, {
                                    value: (0, h.LX)(em),
                                    onChange: (e) => {
                                        null != n && (0, f.cW)(t, { color: e });
                                    },
                                    footer: (0, l.jsxs)("div", {
                                        className: $.XR,
                                        children: [
                                            (0, l.jsx)(S.Q, {
                                                text: V.intl.string(G.default.Fr1ZLG),
                                                onClick: (e) => {
                                                    (e.stopPropagation(), null != n && (0, f.cW)(t, { color: void 0 }));
                                                },
                                            }),
                                            (0, l.jsx)(y.$, {
                                                text: V.intl.string(G.default["3Kpyww"]),
                                                size: "sm",
                                                variant: "primary",
                                                onClick: (e) => {
                                                    (e.stopPropagation(), M());
                                                },
                                            }),
                                        ],
                                    }),
                                }),
                            onClick: (e) => {
                                (e.stopPropagation(),
                                    "pencil" !== eu ? (ej("pencil"), M()) : v("color" === x ? null : "color"));
                            },
                        }),
                        (0, l.jsx)(X, {
                            buttonRef: et,
                            icon: eE,
                            label: ex,
                            hotkey: T.U.find((e) => {
                                let { tool: t } = e;
                                return "stamp" === t;
                            })?.hotkey,
                            selected: d && "stamp" === eu,
                            disabled: o || null == n,
                            expanded: L,
                            pickerOpen: "emoji" === x,
                            showTooltip: L && null == x,
                            onRequestClose: M,
                            onOpenPicker: () => {
                                (ej("stamp"), v("emoji"));
                            },
                            renderPopout: () =>
                                (0, l.jsx)(i.Suspense, {
                                    fallback: null,
                                    children: (0, l.jsx)(K, {
                                        channel: eo,
                                        guildId: el ?? void 0,
                                        pickerIntention: W.EmojiIntention.CHAT,
                                        closePopout: M,
                                        onSelectEmoji: (e) => {
                                            let { emoji: t } = e;
                                            null != t &&
                                                (ej(
                                                    "stamp",
                                                    null != t.id
                                                        ? { id: t.id, animated: t.animated ?? !1 }
                                                        : { unicode: t.surrogates },
                                                ),
                                                M());
                                        },
                                    }),
                                }),
                            onClick: (e) => {
                                (e.stopPropagation(),
                                    null == ec
                                        ? v("emoji" === x ? null : "emoji")
                                        : "stamp" !== eu
                                          ? (ej("stamp"), M())
                                          : v("emoji" === x ? null : "emoji"));
                            },
                        }),
                        (0, l.jsx)(E.m, {
                            shouldShow: L && null == x,
                            delay: 150,
                            text: ev,
                            keyboardShortcut: T.U.find((e) => {
                                let { tool: t } = e;
                                return "ping" === t;
                            })?.hotkey,
                            ariaHidden: !0,
                            asContainer: !0,
                            children: (0, l.jsx)(C.K, {
                                buttonRef: en,
                                icon: I.AtIcon,
                                size: "sm",
                                disabled: o || null == n,
                                tabIndex: L ? 0 : -1,
                                variant: d && "ping" === eu ? "overlay-primary" : "overlay-secondary",
                                "aria-pressed": d && "ping" === eu,
                                "aria-label": ev,
                                onClick: (e) => {
                                    (e.stopPropagation(), ej("ping"), M());
                                },
                            }),
                        }),
                    ],
                }),
                (0, l.jsx)(z, {
                    streamKey: t,
                    targetElementRef: g,
                    disabled: o || null == n || null != x || d,
                    children: (e) =>
                        (0, l.jsx)(E.m, {
                            text: ef,
                            position: "top",
                            delay: 150,
                            shouldShow: null == x && !e,
                            ariaHidden: !o,
                            asContainer: !0,
                            children: (0, l.jsx)(B.Provider, {
                                value: eC,
                                children: (0, l.jsx)(C.K, {
                                    buttonRef: g,
                                    icon: Z,
                                    size: "sm",
                                    variant: d ? "overlay-primary" : "overlay-secondary",
                                    disabled: o,
                                    "aria-pressed": d,
                                    "aria-expanded": L,
                                    "aria-controls": `${A}-tools`,
                                    "aria-label": eg,
                                    onPointerDown: Q,
                                    onPointerCancel: q,
                                    onClick: (e) => {
                                        (e.stopPropagation(), J());
                                    },
                                }),
                            }),
                        }),
                }),
            ],
        })
    );
}
var q = n(652215);
function J(e) {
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
                return null != e && e.state !== q.XYD.ENDED && e.state !== q.XYD.FAILED;
            },
            [t],
        ),
        I = (0, r.bG)([u.A], () => null != u.A.getGuestStreamKey()),
        b = (0, r.bG)([d.A], () => d.A.getRTCConnection()),
        S = (0, r.bG)([m.default], () => m.default.getCurrentUser()),
        y = (0, a.Ay)(S?.getAvatarURL(null, 80), "#ffffff", !1);
    return (i.useEffect(() => {
        function e() {
            k.A.getActiveStreamKey() === t && (0, f.w3)(null);
        }
        return ((C && j && !A && E) || e(), e);
    }, [C, j, t, A, E]),
    C && j)
        ? (0, l.jsx)(
              Q,
              {
                  streamKey: t,
                  connection: b ?? null,
                  avatarColor: y,
                  disabled: I || A || !E,
                  zoomed: A,
                  disallowed: !E,
              },
              I || A || !E ? "disabled" : "enabled",
          )
        : null;
}
