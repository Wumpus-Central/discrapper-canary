(n.r(t), n.d(t, { default: () => ei }));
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
    A = n(976860),
    E = n(219065),
    x = n(802958),
    v = n(734057),
    C = n(31717),
    $ = n(309010),
    M = n(287809),
    _ = n(531685),
    S = n(73153),
    L = n(732276),
    P = n(522602),
    T = n(859708),
    j = n(928152),
    N = n(472587),
    F = n(188538),
    I = n(492428);
let k = /^capture-([1-9]\d*)\.png$/;
function O(e) {
    return P.A.getUploads(e, C.C.ChannelMessage).flatMap((e) => {
        let t = k.exec(e.filename ?? "");
        return null == t ? [] : [{ id: e.id, number: Number(t[1]) }];
    });
}
let R = new Map(),
    V = 0;
function D(e) {
    let t = O(e);
    t.length > 0 ? R.set(e, t) : R.delete(e);
}
function U(e) {
    (null == e.draftType || e.draftType === C.C.ChannelMessage) && D(e.channelId);
}
function z(e) {
    if (e.draftType !== C.C.ChannelMessage) return;
    let { channelId: t } = e,
        n = R.get(t) ?? [];
    D(t);
    let r = new Set(O(t).map((e) => e.number)),
        l = new Set(n.filter((e) => !r.has(e.number)).map((e) => e.number));
    0 !== l.size &&
        (0, I.R)() &&
        (0, j.d6)(t, (e) =>
            [...l].reduce(
                (e, t) =>
                    (function (e, t) {
                        let n = e.split("\n"),
                            r = `\u{1F50D} Capture: ${t}. `,
                            l = !1;
                        for (let e = 0; e < n.length - 1; e++) {
                            if (
                                !/^```(?:capture)?$/.test(n[e]) ||
                                !N.bI.test(n[e + 1]) ||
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
function H(e) {
    if (e.draftType !== C.C.ChannelMessage) return;
    let t = (0, T.a$)(e.channelId);
    null != t &&
        (function (e, t, n) {
            if (!(0, I.R)() || !t.includes(N.Az)) return;
            let r = (0, F.$B)(n),
                l = [...(0, F.$B)(t).keys()].filter((e) => !r.has(e));
            if (0 !== l.length) for (let t of O(e)) l.includes(t.number) && L.A.remove(e, t.id, C.C.ChannelMessage);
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
    J = n(404785);
function K(e) {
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
            className: J.DU,
            children: (0, r.jsx)(G.bB, { reference: n }),
        })
    );
}
var q = n(957565),
    W = n(863629);
let X = new Set(["1516271620237561956", "1484655684975984741", "1484213257680982077"]);
function Y(e) {
    return (
        null != e &&
        (!!X.has(e) || ("development" === window.GLOBAL_ENV.PROJECT_ENV && M.default.getUser(e)?.globalName === "Cap"))
    );
}
function Z(e) {
    if (null == e) return !1;
    if (e.isDM()) return Y(e.getRecipientId());
    if (!e.isThread()) return !1;
    if (Y(e.ownerId) || x.A.getMemberIdsPreview(e.id)?.some(Y) === !0) return !0;
    let t = E.A.getMemberListSections(e.id);
    return null != t && Object.values(t).some((e) => e.userIds.some(Y));
}
function Q(e) {
    return null != e && Z(v.A.getChannel(e.channelId));
}
var ee = n(920638),
    et = n(146587),
    en = n(379003);
function er(e) {
    let { children: t } = e;
    return (0, r.jsx)("div", { className: en._V, children: t });
}
let el = "cap-capture-screenshot";
function ei() {
    let e = (0, I.y)();
    l.useEffect(
        () =>
            e
                ? (function () {
                      if (0 == V++) {
                          for (let e of (0, T.g3)()) D(e);
                          for (let e of B) S.h.subscribe(e, U);
                          (S.h.subscribe("UPLOAD_ATTACHMENT_REMOVE_FILE", z),
                              S.h.subscribe("UPLOAD_ATTACHMENT_REMOVE_FILES", z),
                              S.h.subscribe("DRAFT_CHANGE", H));
                      }
                      return () => {
                          if (0 == --V) {
                              for (let e of B) S.h.unsubscribe(e, U);
                              (S.h.unsubscribe("UPLOAD_ATTACHMENT_REMOVE_FILE", z),
                                  S.h.unsubscribe("UPLOAD_ATTACHMENT_REMOVE_FILES", z),
                                  S.h.unsubscribe("DRAFT_CHANGE", H),
                                  R.clear());
                          }
                      };
                  })()
                : void 0,
        [e],
    );
    let t = (0, W.M)((e) => e.origin),
        n = (0, W.M)((e) => e.userId);
    l.useEffect(() => () => W.M.getState().stop(), []);
    let i = (0, o.bG)(
        [M.default, v.A],
        () => null == n || (M.default.getCurrentUser()?.id === n && (null == t || null != v.A.getChannel(t.channelId))),
        [t, n],
    );
    l.useEffect(() => {
        (i && e) || W.M.getState().stop();
    }, [i, e]);
    let a = (0, o.bG)([v.A, M.default, x.A, E.A], () => Q(t), [t]),
        s = (0, W.M)((e) => e.generation);
    l.useEffect(() => {
        let e;
        a && !(e = W.M.getState()).captureAvailable && Q(e.origin) && e.markCaptureAvailable(e.generation);
    }, [a, s]);
    let u = (0, W.M)((e) => e.captureAvailable) || a;
    return (
        l.useEffect(() => {
            if (null == n || u) return;
            let e = 0;
            function t() {
                (cancelAnimationFrame(e),
                    (e = requestAnimationFrame(() => {
                        let e = v.A.getChannel((0, T.yg)());
                        null != e && Z(e) && W.M.getState().retarget({ channelId: e.id, guildId: e.guild_id }, !0);
                    })));
            }
            let r = [$.Ay, M.default, x.A, E.A];
            for (let e of r) e.addChangeListener(t);
            let l = (0, T.EK)(t);
            return (
                t(),
                () => {
                    for (let n of (cancelAnimationFrame(e), r)) n.removeChangeListener(t);
                    l();
                }
            );
        }, [n, u]),
        e && null != n && i
            ? (0, r.jsx)(ea, { origin: t, userId: n, captureAvailable: u }, `${n}:${t?.channelId ?? "copy"}`)
            : null
    );
}
function ea(e) {
    let { origin: t, userId: E, captureAvailable: x } = e,
        $ = (0, W.M)((e) => e.detailsModalOpen),
        S = (0, W.h)(
            (0, W.M)((e) => e.mode),
            x,
        ),
        [L, P] = l.useState(0),
        T = l.useRef(0),
        N = (0, W.M)((e) => e.instructionsPosition),
        k = (0, o.bG)([_.A], () => _.A.windowSize()),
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
        V = (0, o.bG)([C.A], () => (null == t ? 0 : (0, F.Cw)(C.A.getDraft(t.channelId, C.C.ChannelMessage))), [t]),
        [D, U] = l.useState(null),
        z = (0, o.bG)([y.Ay], () => y.Ay.useReducedMotion),
        H = l.useRef(null);
    return (
        l.useEffect(() => {
            u.O.announce(
                "copy" === S
                    ? `${et.intl.string(ee.default["3JRCAt"])}. ${et.intl.string(ee.default.Frd4Ct)}`
                    : `${et.intl.string(ee.default.rqCZ5j)}. ${et.intl.string(ee.default["5EIAVV"])}`,
            );
        }, [S]),
        l.useEffect(() => {
            let e = W.M.getState().generation,
                r = 0,
                l = { x: 0, y: 0 },
                i = null,
                o = 0,
                s = !1,
                u = Promise.resolve();
            function d(e) {
                return e?.closest("[data-cap-capture-ui]") != null;
            }
            function f() {
                r = 0;
                let e = document.elementFromPoint(l.x, l.y),
                    t = H.current;
                if (null == t) return;
                if (null == e || d(e) || W.M.getState().detailsModalOpen) {
                    ((t.hidden = !0), U(null));
                    return;
                }
                let n = e.getBoundingClientRect();
                i?.element !== e && (i = { element: e, reference: (0, F.xY)(e) });
                let { reference: a } = i;
                ((t.hidden = !1),
                    (t.style.left = `${n.left}px`),
                    (t.style.top = `${n.top}px`),
                    (t.style.width = `${n.width}px`),
                    (t.style.height = `${n.height}px`),
                    U({ reference: a, element: e, point: l }));
            }
            function p() {
                0 === r && (r = requestAnimationFrame(f));
            }
            function g() {
                ((i = null), p());
            }
            function m(e) {
                ((l = { x: e.clientX, y: e.clientY }), p());
            }
            function h() {
                let n = W.M.getState();
                return (
                    n.generation === e &&
                    n.userId === E &&
                    !n.detailsModalOpen &&
                    (0, I.R)() &&
                    M.default.getCurrentUser()?.id === E &&
                    (null == t || null != v.A.getChannel(t.channelId))
                );
            }
            function b(e) {
                let t =
                    "limit" === e
                        ? et.intl.formatToPlainString(ee.default.Ds45OZ, { limit: 5 })
                        : et.intl.string(ee.default.T6QgSo);
                (0, c.P0)({ text: t, variant: "critical", toastKey: el });
            }
            async function y(e) {
                var r, l, i, f;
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
                    y = (0, F.xY)(m),
                    A = crypto.randomUUID();
                if ("copy" === (0, W.h)(W.M.getState().mode, (p = W.M.getState()).captureAvailable || Q(p.origin))) {
                    if (s) return;
                    s = !0;
                    let e = T.current + 1;
                    try {
                        let t;
                        if (
                            (await ((r = (0, w.a)()),
                            (l = (0, F.Hb)(y, e, A)),
                            (f =
                                (t = `
${l}
`).length <= r
                                    ? t
                                    : ((i = (0, F.Hb)((0, F.XV)(y), e, A)),
                                      `
${i}
`)),
                            new Promise((e, t) => (0, q.C)(f, e, t))),
                            !h())
                        )
                            return;
                        ((T.current = e),
                            P(e),
                            (0, c.P0)({
                                text: et.intl.string(ee.default["017b/O"]),
                                variant: "success",
                                toastKey: el,
                            }));
                    } catch {
                        if (!h()) return;
                        (0, c.P0)({ text: et.intl.string(ee.default.VPnMde), variant: "critical", toastKey: el });
                    } finally {
                        s = !1;
                    }
                    return;
                }
                if (null == t) return;
                let E = t.channelId;
                if ((0, F.Cw)(C.A.getDraft(E, C.C.ChannelMessage)) >= 5) return void b("limit");
                let x = (async function (e) {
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
                                        let t =
                                            /^rgba\((?:[^,]+,){3}\s*([\d.]+)\s*\)$/.exec(e) ??
                                            /\/\s*([\d.]+)(%?)\s*\)$/.exec(e);
                                        return null == t || parseFloat(t[1]) / ("%" === t[2] ? 100 : 1) >= 1;
                                    })(e)
                                )
                                    return e;
                            }
                            return null;
                        })(r),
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
                                if (((0, j.d6)(E, (t) => ((e.limitReached = (0, F.Cw)(t) >= 5), t)), e.limitReached))
                                    return void b("limit");
                                function t() {
                                    let e =
                                            Math.max(
                                                o,
                                                ...(0, F.$B)(C.A.getDraft(E, C.C.ChannelMessage)).keys(),
                                                ...O(E).map((e) => e.number),
                                            ) + 1,
                                        t = (0, j.r6)(E, (0, F.Hb)(y, e, A), (0, F.Hb)((0, F.XV)(y), e, A), (0, w.a)());
                                    return "inserted" !== t ? t : ((o = e), e);
                                }
                                let n = !1;
                                try {
                                    let e = await x;
                                    if (!h()) return;
                                    let r = t();
                                    if ("number" != typeof r) return void b(r);
                                    ((n = !0),
                                        (0, j.a5)(E, e, r),
                                        (0, c.P0)({
                                            text: et.intl.string(ee.default["+E7F7e"]),
                                            variant: "success",
                                            toastKey: el,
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
                                        toastKey: el,
                                    });
                                }
                            })();
                        } catch {
                            h() &&
                                (0, c.P0)({
                                    text: et.intl.string(ee.default["PEzSO+"]),
                                    variant: "critical",
                                    toastKey: el,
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
                    W.M.getState().detailsModalOpen ||
                    [...document.querySelectorAll('[role="dialog"], [role="menu"], [role="listbox"]')].some(
                        (e) => e.getClientRects().length > 0 && "visible" === getComputedStyle(e).visibility,
                    ) ||
                    (e.preventDefault(),
                    e.stopImmediatePropagation(),
                    W.M.getState().stop(),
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
                    (cancelAnimationFrame(r),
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
            (0, r.jsxs)("div", {
                className: $ ? `${en.zr} ${en.IU}` : en.zr,
                "data-cap-capture-ui": !0,
                children: [
                    (0, r.jsx)("div", { className: en.Zt, ref: H, hidden: !0 }),
                    (0, r.jsx)(b.A, {
                        className: en.TJ,
                        initialPosition: R,
                        maxX: k.width,
                        maxY: k.height,
                        selector: `.${CSS.escape(en.wx)}, .${CSS.escape(en.ay)}`,
                        snapOrientation: !0,
                        onDragEnd: (e) => W.M.getState().setInstructionsPosition(e),
                        children: (0, r.jsx)(er, {
                            children: (0, r.jsxs)(d.B, {
                                gap: 8,
                                padding: 12,
                                className: en.GA,
                                children: [
                                    (0, r.jsxs)(d.B, {
                                        direction: "horizontal",
                                        align: "center",
                                        wrap: !0,
                                        gap: 8,
                                        className: en.wx,
                                        children: [
                                            (0, r.jsx)(f.E, {
                                                variant: "body-md/semibold",
                                                children: et.intl.string(
                                                    "copy" === S ? ee.default["3JRCAt"] : ee.default.rqCZ5j,
                                                ),
                                            }),
                                            ("copy" === S ? L : V) > 0 &&
                                                (0, r.jsx)("span", {
                                                    className: en.U9,
                                                    children: (0, r.jsx)(
                                                        "span",
                                                        {
                                                            className: z ? void 0 : en.r1,
                                                            children: (0, r.jsx)(p.v, {
                                                                text: et.intl.formatToPlainString(
                                                                    "copy" === S
                                                                        ? ee.default.Pa7EPV
                                                                        : ee.default.VmZmz4,
                                                                    { count: "copy" === S ? L : V, limit: 5 },
                                                                ),
                                                                variant: "blurpleLight",
                                                            }),
                                                        },
                                                        `${S}:${"copy" === S ? L : V}`,
                                                    ),
                                                }),
                                        ],
                                    }),
                                    x
                                        ? (0, r.jsx)(g.l, {
                                              selectionMode: "single",
                                              label: et.intl.string(ee.default["/tVANr"]),
                                              hideLabel: !0,
                                              value: S,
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
                                              onSelectionChange: (e) => W.M.getState().setMode(e),
                                          })
                                        : (0, r.jsx)(f.E, {
                                              variant: "body-xs/normal",
                                              color: "text-subtle",
                                              children: et.intl.string(ee.default.xOVu1x),
                                          }),
                                    (0, r.jsxs)(d.B, {
                                        gap: 6,
                                        className: en.ay,
                                        children: [
                                            (0, r.jsxs)(d.B, {
                                                direction: "horizontal",
                                                align: "center",
                                                gap: 8,
                                                children: [
                                                    (0, r.jsx)("span", {
                                                        className: en.Eb,
                                                        children: (0, r.jsx)(m.MagnifyingGlassIcon, {
                                                            size: "sm",
                                                            color: s.A.colors.ICON_DEFAULT,
                                                        }),
                                                    }),
                                                    (0, r.jsx)(f.E, {
                                                        variant: "body-sm/medium",
                                                        children: et.intl.string(ee.default.gHOWuP),
                                                    }),
                                                ],
                                            }),
                                            (0, r.jsxs)(d.B, {
                                                direction: "horizontal",
                                                align: "center",
                                                gap: 8,
                                                children: [
                                                    (0, r.jsx)("span", {
                                                        className: en.Eb,
                                                        children: (0, r.jsx)(h.e, {
                                                            shortcut: ["shift", et.intl.string(ee.default.u2rQd3)],
                                                        }),
                                                    }),
                                                    (0, r.jsx)(f.E, {
                                                        variant: "body-sm/medium",
                                                        children: et.intl.string(
                                                            "copy" === S ? ee.default.GoY1h0 : ee.default.RUYdcC,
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
                                                        className: en.Eb,
                                                        children: (0, r.jsx)(h.e, { shortcut: "esc" }),
                                                    }),
                                                    (0, r.jsx)(f.E, {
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
                    null != D && (0, r.jsx)(K, { target: D.element, reference: D.reference, point: D.point }),
                ],
            }),
            document.body,
        )
    );
}
