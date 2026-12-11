(n.r(t), n.d(t, { default: () => Q }));
var r = n(477900),
    l = n(582128),
    i = n(333007),
    a = n(621466),
    o = n(855986),
    s = n(646514),
    u = n(765178),
    c = n(858899),
    d = n(331322),
    f = n(834730),
    p = n(237528),
    g = n(691885),
    m = n(7689),
    h = n(475358),
    b = n(712960),
    y = n(775602),
    w = n(135621),
    x = n(976860),
    E = n(734057),
    v = n(31717),
    A = n(287809),
    C = n(531685),
    $ = n(73153),
    M = n(608299),
    S = n(522602),
    L = n(859708),
    T = n(928152),
    _ = n(472587),
    j = n(188538),
    P = n(492428);
let N = /^capture-([1-9]\d*)\.png$/;
function I(e) {
    return S.A.getUploads(e, v.C.ChannelMessage).flatMap((e) => {
        let t = N.exec(e.filename ?? "");
        return null == t ? [] : [{ id: e.id, number: Number(t[1]) }];
    });
}
let k = new Map(),
    R = 0;
function F(e) {
    let t = I(e);
    t.length > 0 ? k.set(e, t) : k.delete(e);
}
function O(e) {
    (null == e.draftType || e.draftType === v.C.ChannelMessage) && F(e.channelId);
}
function D(e) {
    if (e.draftType !== v.C.ChannelMessage) return;
    let { channelId: t } = e,
        n = k.get(t) ?? [];
    F(t);
    let r = new Set(I(t).map((e) => e.number)),
        l = new Set(n.filter((e) => !r.has(e.number)).map((e) => e.number));
    0 !== l.size &&
        (0, P.R)() &&
        (0, T.d6)(t, (e) =>
            [...l].reduce(
                (e, t) =>
                    (function (e, t) {
                        let n = e.split("\n"),
                            r = `\u{1F50D} Capture: ${t}. `,
                            l = !1;
                        for (let e = 0; e < n.length - 1; e++) {
                            if (
                                !/^```(?:capture)?$/.test(n[e]) ||
                                !_.bI.test(n[e + 1]) ||
                                n[e + 2]?.startsWith(r) !== !0
                            )
                                continue;
                            let t = n.indexOf("```", e + 3);
                            if (-1 === t) break;
                            let i = e,
                                a = t;
                            for (; i > 0 && "" === n[i - 1];) i--;
                            for (; a + 1 < n.length && "" === n[a + 1];) a++;
                            let o = i > 0 && a + 1 < n.length ? [""] : [];
                            (n.splice(i, a - i + 1, ...o), (l = !0), (e = i - 1));
                        }
                        return l ? n.join("\n") : e;
                    })(e, t),
                e,
            ),
        );
}
function z(e) {
    if (e.draftType !== v.C.ChannelMessage) return;
    let t = (0, L.a$)(e.channelId);
    null != t &&
        (function (e, t, n) {
            if (!(0, P.R)() || !t.includes(_.Az)) return;
            let r = (0, j.$B)(n),
                l = [...(0, j.$B)(t).keys()].filter((e) => !r.has(e));
            if (0 !== l.length) for (let t of I(e)) l.includes(t.number) && M.A.remove(e, t.id, v.C.ChannelMessage);
        })(e.channelId, t, e.draft);
}
let H = [
    "UPLOAD_ATTACHMENT_ADD_FILES",
    "UPLOAD_ATTACHMENT_UPDATE_FILE",
    "UPLOAD_ATTACHMENT_SET_UPLOADS",
    "UPLOAD_ATTACHMENT_SET_FILE",
    "UPLOAD_ATTACHMENT_POP_FILE",
    "UPLOAD_ATTACHMENT_CLEAR_ALL_FILES",
];
var U = n(763235),
    B = n(404785);
function V(e) {
    let { target: t, reference: n, point: i } = e,
        a = l.useRef(null);
    return (
        l.useLayoutEffect(() => {
            let e = a.current;
            if (null == e) return;
            let { x: n, y: r } = (function (e, t, n, r) {
                let { width: l, height: i } = n;
                function a(e) {
                    return Math.max(8, Math.min(e, r.width - 8 - l));
                }
                function o(e) {
                    return Math.max(8, Math.min(e, r.height - 8 - i));
                }
                let [s, u] = [
                    [a(e.left), e.bottom + 12],
                    [a(e.left), e.top - 12 - i],
                    [e.right + 12, o(e.top)],
                    [e.left - 12 - l, o(e.top)],
                    [t.x + 16, t.y + 16],
                    [t.x - 16 - l, t.y + 16],
                    [t.x + 16, t.y - 16 - i],
                    [t.x - 16 - l, t.y - 16 - i],
                ].find((e) => {
                    let [n, a] = e;
                    return (
                        n >= 8 &&
                        a >= 8 &&
                        n + l <= r.width - 8 &&
                        a + i <= r.height - 8 &&
                        (!(t.x >= n - 8) || !(t.x <= n + l + 8) || !(t.y >= a - 8) || !(t.y <= a + i + 8))
                    );
                }) ?? [t.x + 16, t.y + 16];
                return { x: a(s), y: o(u) };
            })(
                t.getBoundingClientRect(),
                i,
                { width: e.offsetWidth, height: e.offsetHeight },
                { width: document.documentElement.clientWidth, height: document.documentElement.clientHeight },
            );
            ((e.style.left = `${n}px`), (e.style.top = `${r}px`));
        }),
        (0, r.jsx)("div", {
            "data-cap-capture-ui": !0,
            "data-cap-capture-card": !0,
            "aria-hidden": !0,
            ref: a,
            className: B.DU,
            children: (0, r.jsx)(U.bB, { reference: n }),
        })
    );
}
var G = n(957565),
    K = n(863629);
async function W(e) {
    let t = e;
    for (; null != t && "http://www.w3.org/1999/xhtml" !== t.namespaceURI;) t = t.parentElement;
    if (null == t) throw Error("No renderable element");
    if (null != t.closest("[inert]")) throw Error("Element is hidden");
    let r = t,
        { snapdom: l } = await n.e(763632).then(n.bind(n, 588339));
    await document.fonts.ready;
    let i = e.getBoundingClientRect(),
        a = Math.max(0, i.left - 4),
        o = Math.max(0, i.top - 4),
        s = {
            x: a,
            y: o,
            width: Math.min(innerWidth, i.right + 4) - a,
            height: Math.min(innerHeight, i.bottom + 4) - o,
        };
    if (!e.isConnected || s.width <= 0 || s.height <= 0) throw Error("Element is not visible");
    return l.toBlob(r, {
        format: "png",
        clip: s,
        dpr: Math.min(devicePixelRatio, 2, Math.sqrt(4e6 / (s.width * s.height))),
        backgroundColor: (function (e) {
            for (let t = e; null != t; t = t.parentElement) {
                let e = getComputedStyle(t).backgroundColor;
                if (
                    (function (e) {
                        if ("" === e || "transparent" === e) return !1;
                        let t = /^rgba\((?:[^,]+,){3}\s*([\d.]+)\s*\)$/.exec(e) ?? /\/\s*([\d.]+)(%?)\s*\)$/.exec(e);
                        return null == t || parseFloat(t[1]) / ("%" === t[2] ? 100 : 1) >= 1;
                    })(e)
                )
                    return e;
            }
            return null;
        })(r),
        exclude: ["[data-cap-capture-ui]", "[inert]"],
    });
}
var q = n(160676),
    X = n(146587),
    Y = n(379003);
function Z(e) {
    let { children: t } = e;
    return (0, r.jsx)("div", { className: Y._V, children: t });
}
let J = "cap-capture-screenshot";
function Q() {
    let e = (0, P.y)();
    l.useEffect(
        () =>
            e
                ? (function () {
                      if (0 == R++) {
                          for (let e of (0, L.g3)()) F(e);
                          for (let e of H) $.h.subscribe(e, O);
                          ($.h.subscribe("UPLOAD_ATTACHMENT_REMOVE_FILE", D),
                              $.h.subscribe("UPLOAD_ATTACHMENT_REMOVE_FILES", D),
                              $.h.subscribe("DRAFT_CHANGE", z));
                      }
                      return () => {
                          if (0 == --R) {
                              for (let e of H) $.h.unsubscribe(e, O);
                              ($.h.unsubscribe("UPLOAD_ATTACHMENT_REMOVE_FILE", D),
                                  $.h.unsubscribe("UPLOAD_ATTACHMENT_REMOVE_FILES", D),
                                  $.h.unsubscribe("DRAFT_CHANGE", z),
                                  k.clear());
                          }
                      };
                  })()
                : void 0,
        [e],
    );
    let t = (0, K.M)((e) => e.origin),
        n = (0, K.M)((e) => e.userId);
    l.useEffect(() => () => K.M.getState().stop(), []);
    let i = (0, o.bG)(
        [A.default, E.A],
        () => null == n || (A.default.getCurrentUser()?.id === n && (null == t || null != E.A.getChannel(t.channelId))),
        [t, n],
    );
    return (
        l.useEffect(() => {
            (i && e) || K.M.getState().stop();
        }, [i, e]),
        e && null != n && i ? (0, r.jsx)(ee, { origin: t, userId: n }, `${n}:${t?.channelId ?? "copy"}`) : null
    );
}
function ee(e) {
    let { origin: t, userId: n } = e,
        $ = (0, K.M)((e) => e.detailsModalOpen),
        M = (0, K.M)((e) => e.mode),
        [S, L] = l.useState(0),
        _ = l.useRef(0),
        N = (0, K.M)((e) => e.instructionsPosition),
        k = (0, o.bG)([C.A], () => C.A.windowSize()),
        [R] = l.useState(() => {
            let e;
            return (
                N ?? {
                    top:
                        (Number.isFinite(
                            (e = parseFloat(
                                getComputedStyle(document.documentElement).getPropertyValue(
                                    "--custom-app-top-bar-height",
                                ),
                            )),
                        )
                            ? e
                            : 0) + parseFloat(s.A.space.PX_64),
                    right: parseFloat(s.A.space.PX_16),
                }
            );
        }),
        F = (0, o.bG)([v.A], () => (null == t ? 0 : (0, j.Cw)(v.A.getDraft(t.channelId, v.C.ChannelMessage))), [t]),
        [O, D] = l.useState(null),
        z = (0, o.bG)([y.Ay], () => y.Ay.useReducedMotion),
        H = l.useRef(null);
    return (
        l.useEffect(() => {
            u.O.announce(
                `${X.intl.string(q.default.rqCZ5j)}. ${X.intl.string("copy" === K.M.getState().mode ? q.default.Frd4Ct : q.default["5EIAVV"])}`,
            );
            let e = K.M.getState().generation,
                r = 0,
                l = { x: 0, y: 0 },
                i = null,
                o = 0,
                s = !1,
                d = Promise.resolve();
            function f(e) {
                return e?.closest("[data-cap-capture-ui]") != null;
            }
            function p() {
                r = 0;
                let e = document.elementFromPoint(l.x, l.y),
                    t = H.current;
                if (null == t) return;
                if (null == e || f(e) || K.M.getState().detailsModalOpen) {
                    ((t.hidden = !0), D(null));
                    return;
                }
                let n = e.getBoundingClientRect();
                i?.element !== e && (i = { element: e, reference: (0, j.xY)(e) });
                let { reference: a } = i;
                ((t.hidden = !1),
                    (t.style.left = `${n.left}px`),
                    (t.style.top = `${n.top}px`),
                    (t.style.width = `${n.width}px`),
                    (t.style.height = `${n.height}px`),
                    D({ reference: a, element: e, point: l }));
            }
            function g() {
                0 === r && (r = requestAnimationFrame(p));
            }
            function m() {
                ((i = null), g());
            }
            function h(e) {
                ((l = { x: e.clientX, y: e.clientY }), g());
            }
            function b() {
                let r = K.M.getState();
                return (
                    r.generation === e &&
                    r.userId === n &&
                    !r.detailsModalOpen &&
                    (0, P.R)() &&
                    A.default.getCurrentUser()?.id === n &&
                    (null == t || null != E.A.getChannel(t.channelId))
                );
            }
            function y(e) {
                let t =
                    "limit" === e
                        ? X.intl.formatToPlainString(q.default.Ds45OZ, { limit: 5 })
                        : X.intl.string(q.default.T6QgSo);
                (0, c.P0)({ text: t, variant: "critical", toastKey: J });
            }
            async function C(e) {
                let n;
                if (
                    !b() ||
                    !e.shiftKey ||
                    0 !== e.button ||
                    !(0, a.vq)(e.target, Element) ||
                    f(e.target) ||
                    (e.preventDefault(), e.stopImmediatePropagation(), "click" !== e.type || !b())
                )
                    return;
                let r = e.target,
                    l = (0, j.xY)(r),
                    i = crypto.randomUUID();
                if ("copy" === K.M.getState().mode) {
                    if (s) return;
                    s = !0;
                    let e = _.current + 1;
                    try {
                        let t = await (async function (e, t) {
                            if (
                                (Promise.allSettled([t]),
                                "u" > typeof ClipboardItem && "function" == typeof navigator.clipboard?.write)
                            )
                                try {
                                    return (
                                        await navigator.clipboard.write([
                                            new ClipboardItem({
                                                "text/plain": new Blob([e], { type: "text/plain" }),
                                                "image/png": t,
                                            }),
                                        ]),
                                        "image"
                                    );
                                } catch {}
                            return (await new Promise((t, n) => (0, G.C)(e, t, n)), "text");
                        })((0, j.Hb)(l, e, i), W(r));
                        if (!b()) return;
                        ((_.current = e), L(e));
                        let n = X.intl.string("image" === t ? q.default["017b/O"] : q.default.rakaBr);
                        (0, c.P0)({ text: n, variant: "success", toastKey: J });
                    } catch {
                        if (!b()) return;
                        (0, c.P0)({ text: X.intl.string(q.default.VPnMde), variant: "critical", toastKey: J });
                    } finally {
                        s = !1;
                    }
                    return;
                }
                if (null == t) return;
                let u = t.channelId;
                if ((0, j.Cw)(v.A.getDraft(u, v.C.ChannelMessage)) >= 5) return void y("limit");
                let p = W(r);
                (Promise.allSettled([p]),
                    (n = d),
                    (d = (async () => {
                        try {
                            await n;
                        } catch {}
                        try {
                            await (async () => {
                                if (!b()) return;
                                let e = { limitReached: !1 };
                                if (((0, T.d6)(u, (t) => ((e.limitReached = (0, j.Cw)(t) >= 5), t)), e.limitReached))
                                    return void y("limit");
                                function t() {
                                    let e =
                                            Math.max(
                                                o,
                                                ...(0, j.$B)(v.A.getDraft(u, v.C.ChannelMessage)).keys(),
                                                ...I(u).map((e) => e.number),
                                            ) + 1,
                                        t = (0, T.r6)(u, (0, j.Hb)(l, e, i), (0, j.Hb)((0, j.XV)(l), e, i), (0, w.a)());
                                    return "inserted" !== t ? t : ((o = e), e);
                                }
                                let n = !1;
                                try {
                                    let e = await p;
                                    if (!b()) return;
                                    let r = t();
                                    if ("number" != typeof r) return void y(r);
                                    ((n = !0),
                                        (0, T.a5)(u, e, r),
                                        (0, c.P0)({
                                            text: X.intl.string(q.default["+E7F7e"]),
                                            variant: "success",
                                            toastKey: J,
                                        }));
                                } catch {
                                    if (!b()) return;
                                    if (!n) {
                                        let e = t();
                                        if ("number" != typeof e) return void y(e);
                                    }
                                    (0, c.P0)({
                                        text: X.intl.string(q.default["PEzSO+"]),
                                        variant: "critical",
                                        toastKey: J,
                                    });
                                }
                            })();
                        } catch {
                            b() &&
                                (0, c.P0)({
                                    text: X.intl.string(q.default["PEzSO+"]),
                                    variant: "critical",
                                    toastKey: J,
                                });
                        }
                    })()));
            }
            function $(e) {
                "Escape" !== e.key ||
                    e.defaultPrevented ||
                    e.isComposing ||
                    e.altKey ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    K.M.getState().detailsModalOpen ||
                    [...document.querySelectorAll('[role="dialog"], [role="menu"], [role="listbox"]')].some(
                        (e) => e.getClientRects().length > 0 && "visible" === getComputedStyle(e).visibility,
                    ) ||
                    (e.preventDefault(),
                    e.stopImmediatePropagation(),
                    K.M.getState().stop(),
                    null != t &&
                        A.default.getCurrentUser()?.id === n &&
                        null != E.A.getChannel(t.channelId) &&
                        (0, x.pX)(`/channels/${t.guildId ?? "@me"}/${t.channelId}`));
            }
            return (
                window.addEventListener("pointermove", h, !0),
                window.addEventListener("scroll", g, !0),
                window.addEventListener("resize", m),
                window.addEventListener("keydown", $, !0),
                window.addEventListener("pointerdown", C, !0),
                window.addEventListener("pointerup", C, !0),
                window.addEventListener("mousedown", C, !0),
                window.addEventListener("mouseup", C, !0),
                window.addEventListener("click", C, !0),
                () => {
                    (cancelAnimationFrame(r),
                        window.removeEventListener("pointermove", h, !0),
                        window.removeEventListener("scroll", g, !0),
                        window.removeEventListener("resize", m),
                        window.removeEventListener("keydown", $, !0),
                        window.removeEventListener("pointerdown", C, !0),
                        window.removeEventListener("pointerup", C, !0),
                        window.removeEventListener("mousedown", C, !0),
                        window.removeEventListener("mouseup", C, !0),
                        window.removeEventListener("click", C, !0));
                }
            );
        }, [t, n]),
        (0, i.createPortal)(
            (0, r.jsxs)("div", {
                className: $ ? `${Y.zr} ${Y.IU}` : Y.zr,
                "data-cap-capture-ui": !0,
                children: [
                    (0, r.jsx)("div", { className: Y.Zt, ref: H, hidden: !0 }),
                    (0, r.jsx)(b.A, {
                        className: Y.TJ,
                        initialPosition: R,
                        maxX: k.width,
                        maxY: k.height,
                        selector: `.${CSS.escape(Y.wx)}, .${CSS.escape(Y.ay)}`,
                        snapOrientation: !0,
                        onDragEnd: (e) => K.M.getState().setInstructionsPosition(e),
                        children: (0, r.jsx)(Z, {
                            children: (0, r.jsxs)(d.B, {
                                gap: 8,
                                padding: 12,
                                className: Y.GA,
                                children: [
                                    (0, r.jsxs)(d.B, {
                                        direction: "horizontal",
                                        align: "center",
                                        wrap: !0,
                                        gap: 8,
                                        className: Y.wx,
                                        children: [
                                            (0, r.jsx)(f.E, {
                                                variant: "body-md/semibold",
                                                children: X.intl.string(
                                                    "copy" === M ? q.default["3JRCAt"] : q.default.rqCZ5j,
                                                ),
                                            }),
                                            ("copy" === M ? S : F) > 0 &&
                                                (0, r.jsx)("span", {
                                                    className: Y.U9,
                                                    children: (0, r.jsx)(
                                                        "span",
                                                        {
                                                            className: z ? void 0 : Y.r1,
                                                            children: (0, r.jsx)(p.v, {
                                                                text: X.intl.formatToPlainString(
                                                                    "copy" === M ? q.default.Pa7EPV : q.default.VmZmz4,
                                                                    { count: "copy" === M ? S : F, limit: 5 },
                                                                ),
                                                                variant: "blurpleLight",
                                                            }),
                                                        },
                                                        `${M}:${"copy" === M ? S : F}`,
                                                    ),
                                                }),
                                        ],
                                    }),
                                    null != t &&
                                        (0, r.jsx)(g.l, {
                                            selectionMode: "single",
                                            label: X.intl.string(q.default["/tVANr"]),
                                            hideLabel: !0,
                                            value: M,
                                            options: [
                                                {
                                                    id: "capture",
                                                    value: "capture",
                                                    label: X.intl.string(q.default.sAGd6q),
                                                },
                                                { id: "copy", value: "copy", label: X.intl.string(q.default.IYvgFp) },
                                            ],
                                            onSelectionChange: (e) => K.M.getState().setMode(e),
                                        }),
                                    (0, r.jsxs)(d.B, {
                                        gap: 6,
                                        className: Y.ay,
                                        children: [
                                            (0, r.jsxs)(d.B, {
                                                direction: "horizontal",
                                                align: "center",
                                                gap: 8,
                                                children: [
                                                    (0, r.jsx)("span", {
                                                        className: Y.Eb,
                                                        children: (0, r.jsx)(m.MagnifyingGlassIcon, {
                                                            size: "sm",
                                                            color: s.A.colors.ICON_DEFAULT,
                                                        }),
                                                    }),
                                                    (0, r.jsx)(f.E, {
                                                        variant: "body-sm/medium",
                                                        children: X.intl.string(q.default.gHOWuP),
                                                    }),
                                                ],
                                            }),
                                            (0, r.jsxs)(d.B, {
                                                direction: "horizontal",
                                                align: "center",
                                                gap: 8,
                                                children: [
                                                    (0, r.jsx)("span", {
                                                        className: Y.Eb,
                                                        children: (0, r.jsx)(h.e, {
                                                            shortcut: ["shift", X.intl.string(q.default.u2rQd3)],
                                                        }),
                                                    }),
                                                    (0, r.jsx)(f.E, {
                                                        variant: "body-sm/medium",
                                                        children: X.intl.string(
                                                            "copy" === M ? q.default.GoY1h0 : q.default.RUYdcC,
                                                        ),
                                                    }),
                                                ],
                                            }),
                                            (0, r.jsxs)(d.B, {
                                                direction: "horizontal",
                                                align: "center",
                                                gap: 8,
                                                children: [
                                                    (0, r.jsx)("span", {
                                                        className: Y.Eb,
                                                        children: (0, r.jsx)(h.e, { shortcut: "esc" }),
                                                    }),
                                                    (0, r.jsx)(f.E, {
                                                        variant: "body-sm/medium",
                                                        children: X.intl.string(q.default.xzUfkM),
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        }),
                    }),
                    null != O && (0, r.jsx)(V, { target: O.element, reference: O.reference, point: O.point }),
                ],
            }),
            document.body,
        )
    );
}
