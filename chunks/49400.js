(n.r(t), n.d(t, { default: () => ei }));
var l = n(477900),
    r = n(582128),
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
    A = n(976860),
    E = n(219065),
    x = n(802958),
    v = n(734057),
    C = n(31717),
    $ = n(309010),
    M = n(287809),
    S = n(531685),
    L = n(73153),
    T = n(608299),
    _ = n(522602),
    j = n(859708),
    N = n(928152),
    P = n(472587),
    I = n(188538),
    k = n(492428);
let O = /^capture-([1-9]\d*)\.png$/;
function R(e) {
    return _.A.getUploads(e, C.C.ChannelMessage).flatMap((e) => {
        let t = O.exec(e.filename ?? "");
        return null == t ? [] : [{ id: e.id, number: Number(t[1]) }];
    });
}
let F = new Map(),
    D = 0;
function H(e) {
    let t = R(e);
    t.length > 0 ? F.set(e, t) : F.delete(e);
}
function U(e) {
    (null == e.draftType || e.draftType === C.C.ChannelMessage) && H(e.channelId);
}
function z(e) {
    if (e.draftType !== C.C.ChannelMessage) return;
    let { channelId: t } = e,
        n = F.get(t) ?? [];
    H(t);
    let l = new Set(R(t).map((e) => e.number)),
        r = new Set(n.filter((e) => !l.has(e.number)).map((e) => e.number));
    0 !== r.size &&
        (0, k.R)() &&
        (0, N.d6)(t, (e) =>
            [...r].reduce(
                (e, t) =>
                    (function (e, t) {
                        let n = e.split("\n"),
                            l = `\u{1F50D} Capture: ${t}. `,
                            r = !1;
                        for (let e = 0; e < n.length - 1; e++) {
                            if (
                                !/^```(?:capture)?$/.test(n[e]) ||
                                !P.bI.test(n[e + 1]) ||
                                n[e + 2]?.startsWith(l) !== !0
                            )
                                continue;
                            let t = n.indexOf("```", e + 3);
                            if (-1 === t) break;
                            let i = e,
                                a = t;
                            for (; i > 0 && "" === n[i - 1];) i--;
                            for (; a + 1 < n.length && "" === n[a + 1];) a++;
                            let o = i > 0 && a + 1 < n.length ? [""] : [];
                            (n.splice(i, a - i + 1, ...o), (r = !0), (e = i - 1));
                        }
                        return r ? n.join("\n") : e;
                    })(e, t),
                e,
            ),
        );
}
function V(e) {
    if (e.draftType !== C.C.ChannelMessage) return;
    let t = (0, j.a$)(e.channelId);
    null != t &&
        (function (e, t, n) {
            if (!(0, k.R)() || !t.includes(P.Az)) return;
            let l = (0, I.$B)(n),
                r = [...(0, I.$B)(t).keys()].filter((e) => !l.has(e));
            if (0 !== r.length) for (let t of R(e)) r.includes(t.number) && T.A.remove(e, t.id, C.C.ChannelMessage);
        })(e.channelId, t, e.draft);
}
let B = [
    "UPLOAD_ATTACHMENT_ADD_FILES",
    "UPLOAD_ATTACHMENT_UPDATE_FILE",
    "UPLOAD_ATTACHMENT_SET_UPLOADS",
    "UPLOAD_ATTACHMENT_SET_FILE",
    "UPLOAD_ATTACHMENT_POP_FILE",
    "UPLOAD_ATTACHMENT_CLEAR_ALL_FILES",
];
var G = n(763235),
    K = n(404785);
function q(e) {
    let { target: t, reference: n, point: i } = e,
        a = r.useRef(null);
    return (
        r.useLayoutEffect(() => {
            let e = a.current;
            if (null == e) return;
            let { x: n, y: l } = (function (e, t, n, l) {
                let { width: r, height: i } = n;
                function a(e) {
                    return Math.max(8, Math.min(e, l.width - 8 - r));
                }
                function o(e) {
                    return Math.max(8, Math.min(e, l.height - 8 - i));
                }
                let [s, u] = [
                    [a(e.left), e.bottom + 12],
                    [a(e.left), e.top - 12 - i],
                    [e.right + 12, o(e.top)],
                    [e.left - 12 - r, o(e.top)],
                    [t.x + 16, t.y + 16],
                    [t.x - 16 - r, t.y + 16],
                    [t.x + 16, t.y - 16 - i],
                    [t.x - 16 - r, t.y - 16 - i],
                ].find((e) => {
                    let [n, a] = e;
                    return (
                        n >= 8 &&
                        a >= 8 &&
                        n + r <= l.width - 8 &&
                        a + i <= l.height - 8 &&
                        (!(t.x >= n - 8) || !(t.x <= n + r + 8) || !(t.y >= a - 8) || !(t.y <= a + i + 8))
                    );
                }) ?? [t.x + 16, t.y + 16];
                return { x: a(s), y: o(u) };
            })(
                t.getBoundingClientRect(),
                i,
                { width: e.offsetWidth, height: e.offsetHeight },
                { width: document.documentElement.clientWidth, height: document.documentElement.clientHeight },
            );
            ((e.style.left = `${n}px`), (e.style.top = `${l}px`));
        }),
        (0, l.jsx)("div", {
            "data-cap-capture-ui": !0,
            "data-cap-capture-card": !0,
            "aria-hidden": !0,
            ref: a,
            className: K.DU,
            children: (0, l.jsx)(G.bB, { reference: n }),
        })
    );
}
var W = n(957565),
    X = n(863629);
let Y = new Set(["1516271620237561956", "1484655684975984741", "1484213257680982077"]);
function J(e) {
    return (
        null != e &&
        (!!Y.has(e) || ("development" === window.GLOBAL_ENV.PROJECT_ENV && M.default.getUser(e)?.globalName === "Cap"))
    );
}
function Z(e) {
    if (null == e) return !1;
    if (e.isDM()) return J(e.getRecipientId());
    if (!e.isThread()) return !1;
    if (J(e.ownerId) || x.A.getMemberIdsPreview(e.id)?.some(J) === !0) return !0;
    let t = E.A.getMemberListSections(e.id);
    return null != t && Object.values(t).some((e) => e.userIds.some(J));
}
function Q(e) {
    return null != e && Z(v.A.getChannel(e.channelId));
}
var ee = n(160676),
    et = n(146587),
    en = n(379003);
function el(e) {
    let { children: t } = e;
    return (0, l.jsx)("div", { className: en._V, children: t });
}
let er = "cap-capture-screenshot";
function ei() {
    let e = (0, k.y)();
    r.useEffect(
        () =>
            e
                ? (function () {
                      if (0 == D++) {
                          for (let e of (0, j.g3)()) H(e);
                          for (let e of B) L.h.subscribe(e, U);
                          (L.h.subscribe("UPLOAD_ATTACHMENT_REMOVE_FILE", z),
                              L.h.subscribe("UPLOAD_ATTACHMENT_REMOVE_FILES", z),
                              L.h.subscribe("DRAFT_CHANGE", V));
                      }
                      return () => {
                          if (0 == --D) {
                              for (let e of B) L.h.unsubscribe(e, U);
                              (L.h.unsubscribe("UPLOAD_ATTACHMENT_REMOVE_FILE", z),
                                  L.h.unsubscribe("UPLOAD_ATTACHMENT_REMOVE_FILES", z),
                                  L.h.unsubscribe("DRAFT_CHANGE", V),
                                  F.clear());
                          }
                      };
                  })()
                : void 0,
        [e],
    );
    let t = (0, X.M)((e) => e.origin),
        n = (0, X.M)((e) => e.userId);
    r.useEffect(() => () => X.M.getState().stop(), []);
    let i = (0, o.bG)(
        [M.default, v.A],
        () => null == n || (M.default.getCurrentUser()?.id === n && (null == t || null != v.A.getChannel(t.channelId))),
        [t, n],
    );
    r.useEffect(() => {
        (i && e) || X.M.getState().stop();
    }, [i, e]);
    let a = (0, o.bG)([v.A, M.default, x.A, E.A], () => Q(t), [t]),
        s = (0, X.M)((e) => e.generation);
    r.useEffect(() => {
        let e;
        a && !(e = X.M.getState()).captureAvailable && Q(e.origin) && e.markCaptureAvailable(e.generation);
    }, [a, s]);
    let u = (0, X.M)((e) => e.captureAvailable) || a;
    return (
        r.useEffect(() => {
            if (null == n || u) return;
            let e = 0;
            function t() {
                (cancelAnimationFrame(e),
                    (e = requestAnimationFrame(() => {
                        let e = v.A.getChannel((0, j.yg)());
                        null != e && Z(e) && X.M.getState().retarget({ channelId: e.id, guildId: e.guild_id }, !0);
                    })));
            }
            let l = [$.Ay, M.default, x.A, E.A];
            for (let e of l) e.addChangeListener(t);
            let r = (0, j.EK)(t);
            return (
                t(),
                () => {
                    for (let n of (cancelAnimationFrame(e), l)) n.removeChangeListener(t);
                    r();
                }
            );
        }, [n, u]),
        e && null != n && i
            ? (0, l.jsx)(ea, { origin: t, userId: n, captureAvailable: u }, `${n}:${t?.channelId ?? "copy"}`)
            : null
    );
}
function ea(e) {
    let { origin: t, userId: E, captureAvailable: x } = e,
        $ = (0, X.M)((e) => e.detailsModalOpen),
        L = (0, X.h)(
            (0, X.M)((e) => e.mode),
            x,
        ),
        [T, _] = r.useState(0),
        j = r.useRef(0),
        P = (0, X.M)((e) => e.instructionsPosition),
        O = (0, o.bG)([S.A], () => S.A.windowSize()),
        [F] = r.useState(() => {
            let e;
            return (
                P ?? {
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
        D = (0, o.bG)([C.A], () => (null == t ? 0 : (0, I.Cw)(C.A.getDraft(t.channelId, C.C.ChannelMessage))), [t]),
        [H, U] = r.useState(null),
        z = (0, o.bG)([y.Ay], () => y.Ay.useReducedMotion),
        V = r.useRef(null);
    return (
        r.useEffect(() => {
            u.O.announce(
                "copy" === L
                    ? `${et.intl.string(ee.default["3JRCAt"])}. ${et.intl.string(ee.default.Frd4Ct)}`
                    : `${et.intl.string(ee.default.rqCZ5j)}. ${et.intl.string(ee.default["5EIAVV"])}`,
            );
        }, [L]),
        r.useEffect(() => {
            let e = X.M.getState().generation,
                l = 0,
                r = { x: 0, y: 0 },
                i = null,
                o = 0,
                s = !1,
                u = Promise.resolve();
            function d(e) {
                return e?.closest("[data-cap-capture-ui]") != null;
            }
            function f() {
                l = 0;
                let e = document.elementFromPoint(r.x, r.y),
                    t = V.current;
                if (null == t) return;
                if (null == e || d(e) || X.M.getState().detailsModalOpen) {
                    ((t.hidden = !0), U(null));
                    return;
                }
                let n = e.getBoundingClientRect();
                i?.element !== e && (i = { element: e, reference: (0, I.xY)(e) });
                let { reference: a } = i;
                ((t.hidden = !1),
                    (t.style.left = `${n.left}px`),
                    (t.style.top = `${n.top}px`),
                    (t.style.width = `${n.width}px`),
                    (t.style.height = `${n.height}px`),
                    U({ reference: a, element: e, point: r }));
            }
            function p() {
                0 === l && (l = requestAnimationFrame(f));
            }
            function g() {
                ((i = null), p());
            }
            function m(e) {
                ((r = { x: e.clientX, y: e.clientY }), p());
            }
            function h() {
                let n = X.M.getState();
                return (
                    n.generation === e &&
                    n.userId === E &&
                    !n.detailsModalOpen &&
                    (0, k.R)() &&
                    M.default.getCurrentUser()?.id === E &&
                    (null == t || null != v.A.getChannel(t.channelId))
                );
            }
            function b(e) {
                let t =
                    "limit" === e
                        ? et.intl.formatToPlainString(ee.default.Ds45OZ, { limit: 5 })
                        : et.intl.string(ee.default.T6QgSo);
                (0, c.P0)({ text: t, variant: "critical", toastKey: er });
            }
            async function y(e) {
                var l, r, i, f;
                let p, g;
                if (
                    !h() ||
                    !e.shiftKey ||
                    0 !== e.button ||
                    !(0, a.vq)(e.target, Element) ||
                    d(e.target) ||
                    (e.preventDefault(), e.stopImmediatePropagation(), "click" !== e.type || !h())
                )
                    return;
                let m = e.target,
                    y = (0, I.xY)(m),
                    A = crypto.randomUUID();
                if ("copy" === (0, X.h)(X.M.getState().mode, (p = X.M.getState()).captureAvailable || Q(p.origin))) {
                    if (s) return;
                    s = !0;
                    let e = j.current + 1;
                    try {
                        let t;
                        if (
                            (await ((l = (0, w.a)()),
                            (r = (0, I.Hb)(y, e, A)),
                            (f =
                                (t = `
${r}
`).length <= l
                                    ? t
                                    : ((i = (0, I.Hb)((0, I.XV)(y), e, A)),
                                      `
${i}
`)),
                            new Promise((e, t) => (0, W.C)(f, e, t))),
                            !h())
                        )
                            return;
                        ((j.current = e),
                            _(e),
                            (0, c.P0)({
                                text: et.intl.string(ee.default["017b/O"]),
                                variant: "success",
                                toastKey: er,
                            }));
                    } catch {
                        if (!h()) return;
                        (0, c.P0)({ text: et.intl.string(ee.default.VPnMde), variant: "critical", toastKey: er });
                    } finally {
                        s = !1;
                    }
                    return;
                }
                if (null == t) return;
                let E = t.channelId;
                if ((0, I.Cw)(C.A.getDraft(E, C.C.ChannelMessage)) >= 5) return void b("limit");
                let x = (async function (e) {
                    let t = e;
                    for (; null != t && "http://www.w3.org/1999/xhtml" !== t.namespaceURI;) t = t.parentElement;
                    if (null == t) throw Error("No renderable element");
                    if (null != t.closest("[inert]")) throw Error("Element is hidden");
                    let l = t,
                        { snapdom: r } = await n.e(763632).then(n.bind(n, 588339));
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
                    return r.toBlob(l, {
                        format: "png",
                        clip: s,
                        dpr: Math.min(devicePixelRatio, 2, Math.sqrt(4e6 / (s.width * s.height))),
                        backgroundColor: (function (e) {
                            for (let t = e; null != t; t = t.parentElement) {
                                let e = getComputedStyle(t).backgroundColor;
                                if (
                                    (function (e) {
                                        if ("" === e || "transparent" === e) return !1;
                                        let t =
                                            /^rgba\((?:[^,]+,){3}\s*([\d.]+)\s*\)$/.exec(e) ??
                                            /\/\s*([\d.]+)(%?)\s*\)$/.exec(e);
                                        return null == t || parseFloat(t[1]) / ("%" === t[2] ? 100 : 1) >= 1;
                                    })(e)
                                )
                                    return e;
                            }
                            return null;
                        })(l),
                        exclude: ["[data-cap-capture-ui]", "[inert]"],
                    });
                })(m);
                (Promise.allSettled([x]),
                    (g = u),
                    (u = (async () => {
                        try {
                            await g;
                        } catch {}
                        try {
                            await (async () => {
                                if (!h()) return;
                                let e = { limitReached: !1 };
                                if (((0, N.d6)(E, (t) => ((e.limitReached = (0, I.Cw)(t) >= 5), t)), e.limitReached))
                                    return void b("limit");
                                function t() {
                                    let e =
                                            Math.max(
                                                o,
                                                ...(0, I.$B)(C.A.getDraft(E, C.C.ChannelMessage)).keys(),
                                                ...R(E).map((e) => e.number),
                                            ) + 1,
                                        t = (0, N.r6)(E, (0, I.Hb)(y, e, A), (0, I.Hb)((0, I.XV)(y), e, A), (0, w.a)());
                                    return "inserted" !== t ? t : ((o = e), e);
                                }
                                let n = !1;
                                try {
                                    let e = await x;
                                    if (!h()) return;
                                    let l = t();
                                    if ("number" != typeof l) return void b(l);
                                    ((n = !0),
                                        (0, N.a5)(E, e, l),
                                        (0, c.P0)({
                                            text: et.intl.string(ee.default["+E7F7e"]),
                                            variant: "success",
                                            toastKey: er,
                                        }));
                                } catch {
                                    if (!h()) return;
                                    if (!n) {
                                        let e = t();
                                        if ("number" != typeof e) return void b(e);
                                    }
                                    (0, c.P0)({
                                        text: et.intl.string(ee.default["PEzSO+"]),
                                        variant: "critical",
                                        toastKey: er,
                                    });
                                }
                            })();
                        } catch {
                            h() &&
                                (0, c.P0)({
                                    text: et.intl.string(ee.default["PEzSO+"]),
                                    variant: "critical",
                                    toastKey: er,
                                });
                        }
                    })()));
            }
            function x(e) {
                "Escape" !== e.key ||
                    e.defaultPrevented ||
                    e.isComposing ||
                    e.altKey ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    X.M.getState().detailsModalOpen ||
                    [...document.querySelectorAll('[role="dialog"], [role="menu"], [role="listbox"]')].some(
                        (e) => e.getClientRects().length > 0 && "visible" === getComputedStyle(e).visibility,
                    ) ||
                    (e.preventDefault(),
                    e.stopImmediatePropagation(),
                    X.M.getState().stop(),
                    null != t &&
                        M.default.getCurrentUser()?.id === E &&
                        null != v.A.getChannel(t.channelId) &&
                        (0, A.pX)(`/channels/${t.guildId ?? "@me"}/${t.channelId}`));
            }
            return (
                window.addEventListener("pointermove", m, !0),
                window.addEventListener("scroll", p, !0),
                window.addEventListener("resize", g),
                window.addEventListener("keydown", x, !0),
                window.addEventListener("pointerdown", y, !0),
                window.addEventListener("pointerup", y, !0),
                window.addEventListener("mousedown", y, !0),
                window.addEventListener("mouseup", y, !0),
                window.addEventListener("click", y, !0),
                () => {
                    (cancelAnimationFrame(l),
                        window.removeEventListener("pointermove", m, !0),
                        window.removeEventListener("scroll", p, !0),
                        window.removeEventListener("resize", g),
                        window.removeEventListener("keydown", x, !0),
                        window.removeEventListener("pointerdown", y, !0),
                        window.removeEventListener("pointerup", y, !0),
                        window.removeEventListener("mousedown", y, !0),
                        window.removeEventListener("mouseup", y, !0),
                        window.removeEventListener("click", y, !0));
                }
            );
        }, [t, E]),
        (0, i.createPortal)(
            (0, l.jsxs)("div", {
                className: $ ? `${en.zr} ${en.IU}` : en.zr,
                "data-cap-capture-ui": !0,
                children: [
                    (0, l.jsx)("div", { className: en.Zt, ref: V, hidden: !0 }),
                    (0, l.jsx)(b.A, {
                        className: en.TJ,
                        initialPosition: F,
                        maxX: O.width,
                        maxY: O.height,
                        selector: `.${CSS.escape(en.wx)}, .${CSS.escape(en.ay)}`,
                        snapOrientation: !0,
                        onDragEnd: (e) => X.M.getState().setInstructionsPosition(e),
                        children: (0, l.jsx)(el, {
                            children: (0, l.jsxs)(d.B, {
                                gap: 8,
                                padding: 12,
                                className: en.GA,
                                children: [
                                    (0, l.jsxs)(d.B, {
                                        direction: "horizontal",
                                        align: "center",
                                        wrap: !0,
                                        gap: 8,
                                        className: en.wx,
                                        children: [
                                            (0, l.jsx)(f.E, {
                                                variant: "body-md/semibold",
                                                children: et.intl.string(
                                                    "copy" === L ? ee.default["3JRCAt"] : ee.default.rqCZ5j,
                                                ),
                                            }),
                                            ("copy" === L ? T : D) > 0 &&
                                                (0, l.jsx)("span", {
                                                    className: en.U9,
                                                    children: (0, l.jsx)(
                                                        "span",
                                                        {
                                                            className: z ? void 0 : en.r1,
                                                            children: (0, l.jsx)(p.v, {
                                                                text: et.intl.formatToPlainString(
                                                                    "copy" === L
                                                                        ? ee.default.Pa7EPV
                                                                        : ee.default.VmZmz4,
                                                                    { count: "copy" === L ? T : D, limit: 5 },
                                                                ),
                                                                variant: "blurpleLight",
                                                            }),
                                                        },
                                                        `${L}:${"copy" === L ? T : D}`,
                                                    ),
                                                }),
                                        ],
                                    }),
                                    x
                                        ? (0, l.jsx)(g.l, {
                                              selectionMode: "single",
                                              label: et.intl.string(ee.default["/tVANr"]),
                                              hideLabel: !0,
                                              value: L,
                                              options: [
                                                  {
                                                      id: "capture",
                                                      value: "capture",
                                                      label: et.intl.string(ee.default.sAGd6q),
                                                  },
                                                  {
                                                      id: "copy",
                                                      value: "copy",
                                                      label: et.intl.string(ee.default.IYvgFp),
                                                  },
                                              ],
                                              onSelectionChange: (e) => X.M.getState().setMode(e),
                                          })
                                        : (0, l.jsx)(f.E, {
                                              variant: "body-xs/normal",
                                              color: "text-subtle",
                                              children: et.intl.string(ee.default.xOVu1x),
                                          }),
                                    (0, l.jsxs)(d.B, {
                                        gap: 6,
                                        className: en.ay,
                                        children: [
                                            (0, l.jsxs)(d.B, {
                                                direction: "horizontal",
                                                align: "center",
                                                gap: 8,
                                                children: [
                                                    (0, l.jsx)("span", {
                                                        className: en.Eb,
                                                        children: (0, l.jsx)(m.MagnifyingGlassIcon, {
                                                            size: "sm",
                                                            color: s.A.colors.ICON_DEFAULT,
                                                        }),
                                                    }),
                                                    (0, l.jsx)(f.E, {
                                                        variant: "body-sm/medium",
                                                        children: et.intl.string(ee.default.gHOWuP),
                                                    }),
                                                ],
                                            }),
                                            (0, l.jsxs)(d.B, {
                                                direction: "horizontal",
                                                align: "center",
                                                gap: 8,
                                                children: [
                                                    (0, l.jsx)("span", {
                                                        className: en.Eb,
                                                        children: (0, l.jsx)(h.e, {
                                                            shortcut: ["shift", et.intl.string(ee.default.u2rQd3)],
                                                        }),
                                                    }),
                                                    (0, l.jsx)(f.E, {
                                                        variant: "body-sm/medium",
                                                        children: et.intl.string(
                                                            "copy" === L ? ee.default.GoY1h0 : ee.default.RUYdcC,
                                                        ),
                                                    }),
                                                ],
                                            }),
                                            (0, l.jsxs)(d.B, {
                                                direction: "horizontal",
                                                align: "center",
                                                gap: 8,
                                                children: [
                                                    (0, l.jsx)("span", {
                                                        className: en.Eb,
                                                        children: (0, l.jsx)(h.e, { shortcut: "esc" }),
                                                    }),
                                                    (0, l.jsx)(f.E, {
                                                        variant: "body-sm/medium",
                                                        children: et.intl.string(ee.default.xzUfkM),
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        }),
                    }),
                    null != H && (0, l.jsx)(q, { target: H.element, reference: H.reference, point: H.point }),
                ],
            }),
            document.body,
        )
    );
}
