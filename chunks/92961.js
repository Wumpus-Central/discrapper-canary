t.d(n, { ForwardModal: () => eM });
var l = t(477900),
    a = t(582128),
    i = t(435558),
    r = t(837381),
    s = t(855986),
    o = t(404938),
    c = t(765178),
    u = t(834730),
    d = t(858899),
    h = t(292801),
    m = t(646514),
    g = t(192308),
    f = t(683438),
    x = t(140735),
    C = t(559647),
    A = t(465532),
    p = t(928039),
    b = t(408018),
    w = t(143133),
    v = t(915089),
    j = t(123363),
    y = t(135621),
    I = t(378570),
    S = t(223863),
    k = t(151054),
    R = t(734057),
    _ = t(31717),
    P = t(596344),
    E = t(403362),
    N = t(762230),
    F = t(665260),
    M = t(138399),
    D = t(596720),
    O = t(451909),
    T = t(677413),
    V = t(576705),
    L = t(969223),
    U = t(652215),
    G = t(381941);
let H = {
    async sendForward(e, n, t) {
        let l = R.A.getChannel(n),
            a = R.A.getChannel(e.channel_id),
            i = t?.isICYMIGameContentForwarding ? D.VL : a?.guild_id;
        if (null == a && null == i) throw Error("Unable to find original channel for message");
        if (null == l) throw Error("Unable to find destination channel for message");
        let r = O.Ay.parse(l, ""),
            s = {
                guild_id: i,
                channel_id: e.channel_id,
                message_id: e.id,
                type: N.S.FORWARD,
                forward_only:
                    t?.onlyAttachmentIds != null || t?.onlyEmbedIndices != null
                        ? { attachment_ids: t.onlyAttachmentIds, embed_indices: t.onlyEmbedIndices }
                        : void 0,
            },
            o = 0,
            c = t?.withMessage;
        if (null != c) {
            let [e, n] = (0, T.Ay)(c);
            e && ((c = n), (o = (0, F.UI)(o, U.pr7.SUPPRESS_NOTIFICATIONS)));
        }
        (await M.A.sendMessage(l.id, r, !1, {
            messageReference: s,
            location: G.Hx.FORWARDING,
            eagerDispatch: !1,
            flags: o,
        }),
            null == c ||
                "" === c ||
                (0, L.lP)(l, V.A) ||
                (await M.A.sendMessage(l.id, O.Ay.parse(l, c), !1, { location: G.Hx.FORWARDING, flags: o })));
    },
    sendForwards: (e, n, t) => Promise.allSettled(n.map((n) => H.sendForward(e, n, t))),
};
var B = t(530912),
    W = t(71393),
    Q = t(287809);
function K(e) {
    if (!e.isPrivate()) {
        let n = W.A.getGuild(e.guild_id);
        return null != n && n.features.has(U.GuildFeatures.INTERNAL_EMPLOYEE_ONLY);
    }
    return e.recipients.every((e) => {
        let n = Q.default.getUser(e);
        return null != n && n.isStaff();
    });
}
var X = t(355622),
    Y = t(255397),
    J = t(294454),
    q = t(146587),
    z = t(837695);
function Z(e) {
    let {
            message: n,
            canSend: t,
            selectedDestinations: i,
            isSending: r,
            onSend: s,
            inputValue: o,
            setInputValue: c,
        } = e,
        u = (0, y.A)(),
        d = (0, L.QK)(i),
        h = (0, B.VF)(),
        { textValue: m, richValue: g } = o,
        [f, x] = a.useState(!1),
        C = a.useCallback(() => x(!0), []),
        p = a.useCallback(() => x(!1), []),
        b = a.useCallback(
            (e, t, l) => {
                (c({ textValue: t, richValue: l }),
                    null != n && (A.A.saveDraft(n.channel_id, t, _.C.ForwardContextMessage), h(n.channel_id, n.id)));
            },
            [h, n, c],
        ),
        w = a.useCallback(() => {
            (null != n && A.A.clearDraft(n.channel_id, _.C.ForwardContextMessage), s(m));
        }, [n, s, m]),
        v = a.useCallback(
            () => (r || !t || m.length > u || w(), Promise.resolve({ shouldClear: !1, shouldRefocus: !0 })),
            [w, m, u, t, r],
        );
    return (0, l.jsx)(Y.Ay, {
        innerClassName: z.OG,
        onChange: b,
        placeholder: q.intl.string(q.t.ZroO3G),
        channel: d,
        textValue: m,
        richValue: g,
        type: X.oU.FORWARD_MESSAGE_INPUT,
        onBlur: p,
        onFocus: C,
        focused: f,
        onSubmit: v,
        parentModalKey: J.aU,
        autoCompletePosition: "bottom",
        emojiPickerCloseOnModalOuterClick: !0,
        disableThemedBackground: !0,
    });
}
var $ = t(503698),
    ee = t.n($),
    en = t(477262),
    et = t(65154),
    el = t(191023),
    ea = t(588975),
    ei = t(819648),
    er = t(602853),
    es = t(252307),
    eo = t(989238);
function ec(e) {
    let { checkpointData: n } = e,
        t = n.cardId ?? 0,
        a = (0, er.r)(es.f[t].primaryColor).hex();
    return (0, l.jsx)("img", { alt: "", style: { backgroundColor: a }, width: 56, height: 56, src: (0, eo.OW)(t) });
}
var eu = t(366056),
    ed = t(373955),
    eh = t(142617),
    em = t(772210),
    eg = t(36823),
    ef = t(663302),
    ex = t(610771);
function eC(e) {
    let { checkpointData: n } = e,
        t = (0, eh.Hd)("Checkpoint2026ForwardPreview"),
        { character: a } = n,
        i = (0, em.A)(a, 56),
        { secondaryBackgroundColor: r } = (0, ed.j)(n.cardColorPalette);
    return t
        ? (0, l.jsx)("div", {
              className: ef.V,
              style: { backgroundColor: r },
              children:
                  null != a
                      ? (0, l.jsx)("div", {
                            className: ee()(ef.G, ex.reveal, { [ex.loading]: "loading" === i.status }),
                            children: (0, l.jsx)(eg.A, { character: a, images: i }),
                        })
                      : (0, l.jsx)(eu.ExperimentalCheckpointIcon, { color: m.A.colors.ICON_OVERLAY_DARK }),
          })
        : null;
}
var eA = t(532294);
function ep(e) {
    let { checkpointData: n } = e;
    switch (n.version) {
        case eA.wk.V2025:
            return (0, l.jsx)(ec, { checkpointData: n });
        case eA.wk.V2026:
            return (0, l.jsx)(eC, { checkpointData: n });
        default:
            return null;
    }
}
var eb = t(573435),
    ew = t(619517),
    ev = t(448381),
    ej = t(74096),
    ey = t(538355),
    eI = t(253932),
    eS = t(659674),
    ek = t(739126);
let eR = { formatInline: !0, allowLinks: !0, allowHeading: !0, allowList: !0, hideSimpleEmbedContent: !1 };
function e_(e) {
    let { message: n, forwardOptions: t, channel: r } = e,
        o = eI.hH.useSetting(),
        {
            attachments: c,
            embeds: d,
            hasContent: h,
            contentMessage: g,
        } = (function (e) {
            let { message: n, channel: t, forwardOptions: l } = e,
                a = l?.onlyAttachmentIds,
                i = l?.onlyEmbedIndices,
                r = n.messageSnapshots[0]?.message ?? n,
                o = r.attachments;
            null != a ? (o = r.attachments.filter((e) => a.includes(e.id))) : null != i && (o = []);
            let c = [];
            return (
                (0, s.bG)([V.A], () => null != t && !(0, eS.fS)(t, V.A) && (0, eS.ax)(n)) ||
                    ((c = r.embeds),
                    null != i ? (c = r.embeds.filter((e, n) => i.includes(n))) : null != a && (c = [])),
                (null != i || ("" === r.content && c.length > 0)) &&
                    (r = r.set("content", c.map((e) => e.url).join("\n"))),
                "" === r.content &&
                    r.embeds[0]?.rawDescription != null &&
                    (r = r.set("content", r.embeds[0].rawDescription)),
                { attachments: o, embeds: c, hasContent: "" !== r.content && null == a, contentMessage: r }
            );
        })({ message: n, channel: r, forwardOptions: t }),
        f = (0, ei._S)(g),
        x = a.useMemo(() => n.merge({ content: g.content, embeds: g.embeds, customRenderedContent: null }), [g, n]),
        { content: C } = (0, ey.A)(h ? x : null, eR),
        A = c.length,
        p = null,
        b = null,
        w = null;
    if (A > 0 || d.length > 0) {
        let e = (0, i.countBy)(c, (e) => (0, ev.NI)(e, !0)),
            n = e.IMAGE ?? 0,
            t = e.VIDEO ?? 0;
        (n > 0 && t > 0
            ? ((p = q.intl.formatToPlainString(q.t.Lr0Top, { image_count: n, video_count: t })), (b = en.ImagesIcon))
            : t > 0
              ? ((p = q.intl.formatToPlainString(q.t.SJ6pPX, { count: t })), (b = et.CirclePlayIcon))
              : n > 0
                ? ((p = q.intl.formatToPlainString(q.t.h4pFfU, { count: n })),
                  (b = 1 === n ? el.ImageIcon : en.ImagesIcon))
                : ((p = q.intl.formatToPlainString(q.t["89ihS8"], { count: A })), (b = ea.AttachmentIcon)),
            t > 0 && A === t
                ? (w = (0, l.jsxs)("div", {
                      className: ee()(ek.cR, ek.JZ),
                      children: [
                          (0, l.jsx)(ew.A, { className: ek.xn, src: c[0].proxy_url, width: 56, height: 56 }),
                          (0, l.jsx)(et.CirclePlayIcon, { className: ek.uZ, size: "md", color: "white" }),
                      ],
                  }))
                : A > 0
                  ? (w = (0, l.jsx)("div", {
                        className: ek.cR,
                        children: (0, l.jsx)(ew.A, { src: c[0].proxy_url, width: 56, height: 56 }),
                    }))
                  : d[0]?.thumbnail?.proxyURL != null &&
                    (w = (0, l.jsx)("div", {
                        className: ek.cR,
                        children: (0, l.jsx)(ew.A, { src: d[0].thumbnail.proxyURL, width: 56, height: 56 }),
                    })));
    }
    return (
        A > 1 &&
            null != w &&
            (w = (0, l.jsxs)("div", {
                className: ek.EW,
                children: [
                    (0, l.jsx)(eb.Ay, {
                        mask: eb.Ay.Masks.FORWARD_ATTACHMENT_PILE_OVERFLOW,
                        width: 56,
                        height: 56,
                        children: w,
                    }),
                    (0, l.jsxs)(u.E, {
                        className: ek.mB,
                        variant: "body-xs/semibold",
                        color: "text-default",
                        children: ["+", A - 1],
                    }),
                ],
            })),
        (0, l.jsxs)("div", {
            className: ek.sq,
            children: [
                (0, l.jsxs)("div", {
                    className: ek.FG,
                    children: [
                        null != f && (0, l.jsx)(u.E, { variant: "body-md/medium", children: (0, ei.b5)(f) }),
                        h &&
                            (0, l.jsx)(ej.Ay, {
                                className: ee()(ek.vp, A > 0 && ek.NL),
                                message: n,
                                content: C,
                                compact: o,
                            }),
                        A > 0 &&
                            (0, l.jsxs)("div", {
                                className: ek.kp,
                                children: [
                                    null != b &&
                                        (0, l.jsx)(b, {
                                            size: "custom",
                                            width: h ? 18 : 20,
                                            color: m.A.colors.TEXT_MUTED,
                                        }),
                                    null != p &&
                                        (0, l.jsx)(u.E, {
                                            variant: h ? "body-sm/medium" : "body-md/medium",
                                            color: "text-muted",
                                            children: p,
                                        }),
                                ],
                            }),
                    ],
                }),
                w,
                null != f && (0, l.jsx)("div", { className: ek.cR, children: (0, l.jsx)(ep, { checkpointData: f }) }),
            ],
        })
    );
}
var eP = t(61916),
    eE = t(290782);
let eN = (0, v.Ld)();
function eF() {
    return (0, l.jsx)("div", {
        className: z.wV,
        children: (0, l.jsx)(u.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: q.intl.string(q.t.V6nAfF),
        }),
    });
}
function eM(e) {
    let {
            message: n,
            initialSelectedDestinations: v = [],
            forwardOptions: N,
            onClose: F,
            onRequestSent: M,
            customTitle: D,
            customSubtitle: O,
            customPreview: T,
            customSendHandler: V,
            customValidateDestination: U,
            additionalActions: G,
            channelFilter: W,
            source: X,
            ...Y
        } = e,
        $ = n?.channel_id,
        ee = n?.id,
        en = a.useMemo(() => (null != $ ? (0, S._5)($) : void 0), [$]),
        [et, el] = a.useState(!1),
        ea = (0, s.bG)(
            [P.A],
            () => ("checkpoint" === X ? n : null != n ? (P.A.getMessage(n.channel_id, n.id) ?? n) : void 0),
            [n, X],
        ),
        ei = (0, s.bG)([R.A], () => (null != $ ? R.A.getChannel($) : void 0), [$]),
        er = (0, B.Jf)(),
        es = (0, B.nL)(),
        eo = a.useRef(0),
        ec = a.useRef(0),
        [eu, ed] = a.useState(v),
        eh = eu.length,
        em = eh >= 5,
        eg = (0, L.QK)(eu),
        ef = (0, L.l2)(eu),
        ex = (0, s.bG)([_.A], () => (null != ea ? _.A.getDraft(ea.channel_id, _.C.ForwardContextMessage) : "")),
        [eC, eA] = a.useState(() => (0, b.ur)(ex)),
        ep = (0, L.M6)(eu),
        eb = (0, y.A)(),
        [ew, ev] = a.useState(""),
        { results: ej, updateSearchText: ey } = (0, k.R)({
            selectedDestinations: eu,
            originDestination: en,
            includeMissingDMs: !0,
            channelFilter: W,
        }),
        eI = a.useCallback(
            (e) => {
                (ev(e), ey(e));
            },
            [ey],
        ),
        eS = a.useCallback(
            (e) => {
                (eI(e), (ec.current += 1), "" !== e && null != $ && null != ee && es($, ee));
            },
            [$, ee, es, eI],
        ),
        ek = a.useCallback(() => {
            eI("");
        }, [eI]),
        eR = a.useCallback(async () => {
            (null != $ &&
                null != ee &&
                (0, B.hH)({
                    channelId: $,
                    messageId: ee,
                    numDestinationChanges: eo.current,
                    numQueryChanges: ec.current,
                }),
                await F());
        }, [$, ee, F]),
        eM = a.useRef(null);
    a.useEffect(() => {
        "" === ew && eM.current?.focus();
    }, [ew]);
    let eD = a.useMemo(
            () =>
                (0, i.throttle)(
                    () => {
                        (0, d.P0)({
                            text: q.intl.string(q.t.kwmYkt),
                            icon: h.ArrowAngleRightUpIcon,
                            iconColor: m.A.colors.ICON_FEEDBACK_POSITIVE,
                        });
                    },
                    3e3,
                    { leading: !0, trailing: !1 },
                ),
            [],
        ),
        eO = a.useCallback(
            (e, n) => {
                null != $ && null != ee && er($, ee, "" !== ew);
                let t = !eu.some((n) => {
                    let { type: t, id: l } = n;
                    return t === e.type && l === e.id;
                });
                if (!t || !em) {
                    if (null != n) {
                        let e = t ? q.t.u2qHzE : q.t["+yF0ds"];
                        c.O.announce(q.intl.formatToPlainString(e, { name: n, count: t ? eh + 1 : eh - 1 }), "polite");
                    }
                    ((eo.current += 1),
                        t && eI(""),
                        ed((n) => {
                            let t = n.findIndex((n) => {
                                let { type: t, id: l } = n;
                                return t === e.type && l === e.id;
                            });
                            if (-1 === t) return [e, ...n];
                            let l = [...n];
                            return (l.splice(t, 1), l);
                        }));
                }
            },
            [$, eh, em, ee, ew, eu, eI, er],
        ),
        eT = a.useCallback(
            async function (e) {
                let {
                    withMessage: a,
                    transitionToDestination: i,
                    closeAfterSend: r,
                } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                if (null != V)
                    return void (await V(e, { withMessage: a, transitionToDestination: i, closeAfterSend: r }, el));
                if (null == $ || null == ee)
                    return void (0, d.P0)({
                        text: q.intl.string((0, w.dU)(q.t.R0RpRX, eE.default.cS8bw3)),
                        variant: "critical",
                    });
                let s = P.A.getMessage($, ee) ?? n;
                if (null == s)
                    return void (0, d.P0)({
                        text: q.intl.string((0, w.dU)(q.t.R0RpRX, eE.default.cS8bw3)),
                        variant: "critical",
                    });
                el(!0);
                let o = (await Promise.all(e.map(S.pk))).filter(E.Vq);
                if (
                    (function (e, n) {
                        if (!Q.default.getCurrentUser()?.isStaff()) return !1;
                        let t = R.A.getChannel(e.channel_id);
                        return (
                            null != t &&
                            !!K(t) &&
                            n.some((e) => {
                                let n = R.A.getChannel(e);
                                return !(null == n || n.isPrivate()) && !K(n);
                            })
                        );
                    })(s, o) &&
                    !(await new Promise((e) => {
                        (0, g.mM)(async () => {
                            let { default: n } = await t.e(351954).then(t.bind(t, 156073));
                            return (t) => (0, l.jsx)(n, { ...t, onConfirm: () => e(!0), onBack: () => e(!1) });
                        });
                    }))
                )
                    return void el(!1);
                (r && (0, J.Be)(),
                    M?.(),
                    i &&
                        (await j.A.fetchMessages({ channelId: o[0] }),
                        (0, I.iN)(o[0], { openTextInVoiceIfVoiceChannel: !0 })));
                let c = await H.sendForwards(s, o, { ...N, withMessage: a }),
                    u = o.some((e) => {
                        let n = R.A.getChannel(e);
                        return null != n && n.rateLimitPerUser > 0;
                    });
                if (
                    c.every((e) => {
                        let { status: n } = e;
                        return "fulfilled" === n;
                    })
                ) {
                    ((0, B.TA)({
                        channelId: $,
                        messageId: ee,
                        hasError: !1,
                        hasContextMessage: null != a && "" !== a,
                        numDestinations: o.length,
                        numDestinationChanges: eo.current,
                        numQueryChanges: ec.current,
                        anyDestinationHasSlowmode: u,
                    }),
                        eD());
                    return;
                }
                (0, B.TA)({
                    channelId: $,
                    messageId: ee,
                    hasError: !0,
                    hasContextMessage: null != a && "" !== a,
                    numDestinations: o.length,
                    numDestinationChanges: eo.current,
                    numQueryChanges: ec.current,
                    anyDestinationHasSlowmode: u,
                });
                let h = e.filter((e, n) => "rejected" === c[n].status);
                (0, J.vK)({ message: s, failedDestinations: h, forwardOptions: N });
            },
            [$, N, ee, n, M, eD, V],
        ),
        eV = a.useCallback(
            (e) => {
                eT(eu, { withMessage: e, transitionToDestination: 1 === eu.length, closeAfterSend: !0 });
            },
            [eT, eu],
        ),
        eL = a.useCallback(() => {
            (null != ea && A.A.clearDraft(ea.channel_id, _.C.ForwardContextMessage), eV(eC.textValue));
        }, [ea, eC.textValue, eV]),
        eU = (0, eP.s)({
            rowData: ej,
            message: ea,
            originChannel: ei,
            selectedDestinations: eu,
            handleToggleDestination: eO,
            disableSelection: em,
            validateDestination: U,
        }),
        eG = a.useRef(null),
        eH = (0, p.A)("forward-modal", eG),
        eB = a.useMemo(
            () =>
                ej.length > 0
                    ? eU
                    : { sections: [1], sectionHeight: 0, renderRow: () => (0, l.jsx)(eF, {}), rowHeight: 72 },
            [ej, eU],
        ),
        eW = eh <= 1 ? q.intl.string(q.t.TXNS7S) : q.intl.formatToPlainString(q.t.jWtYUm, { count: eh });
    return (0, l.jsx)(r.hD, {
        navigator: eH,
        children: (0, l.jsx)(r.PR, {
            children: (e) => {
                let { ref: n, ...t } = e;
                return (0, l.jsx)(o.a, {
                    ...Y,
                    onClose: eR,
                    title: D ?? q.intl.string(q.t["+SkRRj"]),
                    subtitle:
                        O ??
                        (em ? q.intl.formatToPlainString(q.t["3Fbkir"], { count: 5 }) : q.intl.string(q.t["VA+btJ"])),
                    input: (0, l.jsxs)(l.Fragment, {
                        children: [
                            (0, l.jsx)(f.I, {
                                ref: eM,
                                query: ew,
                                onChange: eS,
                                onClear: ek,
                                placeholder: q.intl.string(q.t["5h0QOP"]),
                                "aria-label": q.intl.string(q.t["5h0QOP"]),
                                autoFocus: !0,
                            }),
                            ef.length > 0 &&
                                (0, l.jsx)(x.A, {
                                    id: eN,
                                    children: q.intl.formatToPlainString(q.t["5X5Oe2"], { names: ef.join(", ") }),
                                }),
                        ],
                    }),
                    preview:
                        T ??
                        (null != ea &&
                            (0, l.jsxs)(l.Fragment, {
                                children: [
                                    (0, l.jsx)(e_, { message: ea, forwardOptions: N, channel: eg }),
                                    ep.length > 0 &&
                                        eC.textValue.length > 0 &&
                                        (0, l.jsx)(u.E, {
                                            className: z.Lt,
                                            variant: "body-sm/normal",
                                            color: "text-feedback-warning",
                                            children: q.intl.format(q.t.xJFpij, {
                                                count: ep.length,
                                                channelNames: ep.join(", "),
                                            }),
                                        }),
                                ],
                            })),
                    actionBarInput: (0, l.jsx)(Z, {
                        message: ea,
                        canSend: eh > 0,
                        selectedDestinations: eu,
                        isSending: et,
                        onSend: eV,
                        inputValue: eC,
                        setInputValue: eA,
                    }),
                    actions: [
                        ...(G ?? []),
                        {
                            variant: "primary",
                            text: eW,
                            "aria-describedby": ef.length > 0 ? eN : void 0,
                            onClick: eL,
                            disabled: eh <= 0 || eC.textValue.length > eb,
                            loading: et,
                            icon: C.SendMessageIcon,
                            iconPosition: "end",
                        },
                    ],
                    actionBarInputLayout: "chat-input",
                    listProps: {
                        ...eB,
                        ...t,
                        innerRole: void 0,
                        ref: (e) => {
                            ((eG.current = e), (n.current = e?.getScrollerNode() ?? null));
                        },
                    },
                });
            },
        }),
    });
}
