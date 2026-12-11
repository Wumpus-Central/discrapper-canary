(n.d(t, { A: () => nQ }), n(938796));
var l = n(477900),
    i = n(582128),
    s = n(503698),
    a = n.n(s),
    r = n(284009),
    o = n.n(r),
    c = n(607399),
    d = n(478437),
    u = n(665260),
    h = n(855986),
    m = n(265872),
    g = n(568602),
    p = n(707554),
    A = n(140735),
    f = n(192308),
    C = n(465532),
    E = n(138399),
    x = n(414798),
    I = n(608299),
    S = n(524886),
    y = n(820284),
    b = n(955572),
    _ = n(775602),
    v = n(149468),
    j = n(211401),
    T = n(989837),
    N = n(500049),
    M = n(721768),
    R = n(151596),
    D = n(842209),
    k = n(861382),
    L = n(392054),
    P = n(168186),
    O = n(545152),
    U = n(972995),
    G = n(859708),
    w = n(355622),
    F = n(408018);
(n(321073), n(323874), n(14289), n(35956));
var H = n(156150),
    B = n(115560),
    K = n(646514),
    V = n(717421),
    z = n(559106),
    W = n(43990),
    q = n(834730),
    $ = n(559647),
    Z = n(163328),
    J = n(165862),
    X = n(477782),
    Y = n(241326),
    Q = n(81369),
    ee = n(866665),
    et = n(939249),
    en = n(750943),
    el = n(155718),
    ei = n(793574),
    es = n(688810),
    ea = n(313050);
let er = (0, n(839214).D)(() => ({ channelDrafts: {} }));
function eo(e, t) {
    er.setState((n) => {
        let l = n.channelDrafts[e];
        return {
            channelDrafts: {
                ...n.channelDrafts,
                [e]: { heroUploadId: null, title: "", publish: !0, createThread: !0, ...l, ...t },
            },
        };
    });
}
var ec = n(598071),
    ed = n(101555),
    eu = n(710867),
    eh = n(703007),
    em = n(2553),
    eg = n(946274),
    ep = n(489414),
    eA = n(274652),
    ef = n(135621),
    eC = n(406704),
    eE = n(253932),
    ex = n(31717),
    eI = n(638128),
    eS = n(522602),
    ey = n(515718),
    eb = n(723702),
    e_ = n(518960),
    ev = n(486319),
    ej = n(719442),
    eT = n(267102),
    eN = n(140177),
    eM = n(323350),
    eR = n(339200),
    eD = n(306749),
    ek = n(551483);
let eL = {
    ...w.oU.GENERIC_RICH_TEXTAREA,
    markdown: { disableBlockQuotes: !0, disableCodeBlocks: !0, disableInlineCode: !0 },
};
function eP(e) {
    let {
            channel: t,
            className: n,
            containerClassName: s,
            placeholder: a,
            spellCheck: r,
            title: o,
            onChange: c,
            onPlainTextChange: d,
            onEnter: u,
        } = e,
        h = i.useContext(eT.Ay),
        m = i.useRef(o),
        [g] = i.useState(() => {
            let e = (0, ej.ie)();
            return (
                (e.children = (0, F.x7)(o)),
                (e.selection = { anchor: ek.K, focus: ek.K }),
                (0, eD.a)({
                    editor: e,
                    chatInputType: eL,
                    channel: t,
                    windowContext: h,
                    previewMarkdown: !0,
                    updateState: (e, t, n) => {
                        let { value: l, selection: i } = n;
                        (void 0 !== l && (e.children = l), null != i && (e.selection = i), e.onChange());
                    },
                }),
                !(function (e) {
                    let { insertText: t } = e;
                    ((e.insertBreak = () => {}),
                        (e.insertSoftBreak = () => {}),
                        (e.insertText = (n) => {
                            let l = n.replace(/\r\n|\r|\n/g, " ");
                            (0, eM.WO)(eR.VW.richValue(e), { mode: "raw" }).length -
                                (null != e.selection && ej.Q6.isExpanded(e.selection)
                                    ? (0, eM.WO)(eR.VW.richValue(e), { mode: "raw", range: e.selection }).length
                                    : 0) +
                                l.length <=
                                140 && t(l);
                        }));
                })(e),
                e
            );
        });
    (i.useLayoutEffect(() => {
        g.onChange();
    }, [g]),
        i.useEffect(() => {
            o !== m.current &&
                ((m.current = o),
                (g.children = (0, F.x7)(o)),
                (g.selection = { anchor: ek.K, focus: ek.K }),
                g.onChange());
        }, [g, o]));
    let p = i.useCallback(
            (e) => {
                let t = (0, eM.WO)(e, { mode: "raw" }),
                    n = (0, eM.WO)(e, { mode: "plain" }),
                    l = t !== m.current;
                ((m.current = t), d(n), l && c(t));
            },
            [c, d],
        ),
        A = i.useCallback(
            (e) => {
                "Enter" === e.key && (e.preventDefault(), e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || u());
            },
            [u],
        );
    return (0, l.jsx)(eN.A, {
        editor: g,
        channelId: t.id,
        guildId: t.guild_id,
        className: n,
        containerClassName: s,
        placeholder: a,
        spellCheck: r,
        "aria-multiline": !1,
        onChange: p,
        onKeyDown: A,
    });
}
var eO = n(811941),
    eU = n(12764),
    eG = n(255397),
    ew = n(851023),
    eF = n(102077),
    eH = n(652215);
n(827669);
var eB = n(294920),
    eK = n(478644),
    eV = n(146587),
    ez = n(806686),
    eW = n(495088);
function eq(e, t, n) {
    return {
        media: { url: e, proxyUrl: e, loadingState: el.TD.UNKNOWN, flags: 0 },
        description: t ?? void 0,
        spoiler: n,
    };
}
let e$ = i.memo(function (e) {
    let t,
        n,
        { ref: s, ...r } = e,
        {
            textValue: c,
            richValue: d,
            className: u,
            id: g,
            required: p,
            disabled: A,
            accessibilityLabel: f,
            channel: C,
            type: E,
            focused: x,
            onChange: S,
            onResize: y,
            onBlur: b,
            onFocus: v,
            onKeyDown: j,
            onSubmit: T,
            promptToUpload: N,
            canMentionRoles: M,
            canMentionChannels: R,
            maxCharacterCount: D,
            placeholder: L,
            "aria-describedby": P,
            "aria-labelledby": O,
            setEditorRef: U,
            autoCompletePosition: G,
            disableThemedBackground: F = !1,
            emojiPickerCloseOnModalOuterClick: B,
            parentModalKey: K,
        } = r,
        J = er.useField("channelDrafts")[C.id],
        X = J?.title ?? "",
        Y = J?.heroUploadId,
        Q = (0, h.bG)([eS.A], () => (null != Y ? eS.A.getUpload(C.id, Y, ex.C.ChannelMessage) : null)),
        ee = Q?.item,
        et = null != ee && ee.platform === eA.x.WEB ? ee.file : null,
        en = J?.publish ?? !0,
        ed = J?.createThread ?? !0;
    o()(null != E, "chat input type must be set");
    let { analyticsLocations: eh } = (0, es.Ay)(ei.A.CHANNEL_TEXT_AREA),
        em = (0, eG.L0)(s),
        eg = i.useRef(null),
        ey = i.useRef(null),
        e_ = (0, eG.Wh)(em, ey),
        ej = i.useRef(null),
        eT = i.useRef(null),
        eN = i.useRef(X);
    U?.(ey.current);
    let { activeCommand: eM } = (0, h.cf)([k.A], () => ({
            activeCommand: E.commands?.enabled ? k.A.getActiveCommand(C.id) : null,
            activeCommandSection: E.commands?.enabled ? k.A.getActiveCommandSection(C.id) : null,
        })),
        {
            isLurking: eR,
            isPendingMember: eD,
            disabled: ek,
            canAttachFiles: eL,
            canEveryoneSendMessages: ew,
        } = (0, eG.Sk)(C, E, eM, A),
        eH = !eE.D_.useSetting() && !(0, eb.Ct)() && null != window.ResizeObserver,
        eK = !eH || !E.commands?.enabled || !x || "/" !== c,
        e$ = (0, ef.A)(),
        { fontSize: eQ } = (0, h.cf)([_.Ay], () => ({
            fontSize: _.Ay.fontSize,
            isSubmitButtonEnabled: _.Ay.isSubmitButtonEnabled,
        })),
        e0 = (0, h.bG)([eI.A], () => eI.A.isEnabled());
    i.useEffect(() => {
        eH || (eN.current = X);
    }, [X, eH]);
    let e1 = i.useCallback((e) => eo(C.id, { title: e }), [C.id]),
        e2 = i.useCallback((e) => {
            eN.current = e;
        }, []),
        e3 = i.useCallback(() => ey.current?.focus(), []),
        e4 = (0, eC.n)(C);
    (0, eG.N_)(E, ek, C.id);
    let { eventEmitter: e5, handleEditorSelectionChanged: e7 } = (0, eG.ml)(ey, c, d),
        e8 = i.useCallback(
            (e) => {
                function t(e) {
                    return (
                        e.shouldClear &&
                            (eo(C.id, { title: "", heroUploadId: null }), (eN.current = ""), ey.current?.blur()),
                        e
                    );
                }
                let n = [],
                    l = `${
                        X.length > 0
                            ? `# ${X}
`
                            : ""
                    }${e.value}`,
                    i = (
                        eN.current.length > 0
                            ? eN.current
                            : e.value.length > 0
                              ? e.value
                              : eV.intl.string(eV.t["7Xm5QI"])
                    ).slice(0, 100),
                    s = eS.A.getUploads(C.id, ex.C.ChannelMessage),
                    a = s.find((e) => e.id === Y);
                if (null == a)
                    return T({
                        ...e,
                        value: l,
                        announcementSendOptions: { createThread: e4 && ed, threadName: i, publish: en },
                    }).then(t);
                (!(function (e, t) {
                    let n = new Set(t.map((e) => e.filename ?? "")),
                        l = new Set();
                    for (let i of t) {
                        let t = i.filename ?? "";
                        if (!l.has(t)) {
                            l.add(t);
                            continue;
                        }
                        let s = t.lastIndexOf("."),
                            a = s > 0 ? t.slice(0, s) : t,
                            r = s > 0 ? t.slice(s) : "",
                            o = 1,
                            c = `${a}_${o}${r}`;
                        for (; n.has(c);) ((o += 1), (c = `${a}_${o}${r}`));
                        (n.add(c), l.add(c), I.A.update(e, i.id, ex.C.ChannelMessage, { filename: c }));
                    }
                })(C.id, s),
                    n.push({
                        type: el.I5.MEDIA_GALLERY,
                        items: [eq(`attachment://${a.filename}`, null, !1)],
                        id: eB.PX,
                    }),
                    l.length > 0 && n.push({ type: el.I5.TEXT_DISPLAY, content: l, id: eB.sm }));
                let r = s.filter((e) => e !== a),
                    o = r.filter((e) => e.isImage || e.isVideo),
                    c = r.filter((e) => !e.isImage && !e.isVideo),
                    d = o.map((e) => eq(`attachment://${e.filename}`, e.description, e.spoiler));
                return (
                    d.length > 0 && n.push({ type: el.I5.MEDIA_GALLERY, items: d, id: eB.AI }),
                    c.forEach((e, t) => {
                        n.push({
                            type: el.I5.FILE,
                            file: eq(`attachment://${e.filename}`, e.description, e.spoiler).media,
                            id: (0, ep.X1)(82766 + t),
                            spoiler: e.spoiler,
                            name: null,
                            size: null,
                        });
                    }),
                    T({
                        ...e,
                        value: l,
                        components: n,
                        announcementSendOptions: { createThread: e4 && ed, threadName: i, publish: en },
                    }).then(t)
                );
            },
            [T, X, Y, C.id, ed, en, e4],
        ),
        { submit: e6, handleSubmit: e9 } = (0, eG.Zx)(e8, E, ey, eT, C.id),
        { autocompleteRef: te, handleMaybeShowAutocomplete: tt, handleHideAutocomplete: tn } = (0, eG.v7)(),
        tl = i.useCallback(() => eT?.current?.hide(), []),
        { editorHeight: ti, handleResize: ts } = (0, eG.ck)(y),
        {
            handleTab: ta,
            handleEnter: tr,
            handleSpace: to,
            handleMoveSelection: tc,
        } = ((t = i.useCallback(
            () => !!(!eK && eg.current?.onTabOrEnter(!1)) || te.current?.onTabOrEnter(!1) || !1,
            [eK],
        )),
        (n = i.useCallback(() => !!(!eK && eg.current?.onTabOrEnter(!0)) || te.current?.onTabOrEnter(!1) || !1, [eK])),
        {
            handleTab: t,
            handleEnter: n,
            handleSpace: i.useCallback(() => te.current?.onSpace() || !1, [te]),
            handleMoveSelection: i.useCallback(
                (e) => !!(!eK && eg.current?.onMoveSelection(e)) || te.current?.onMoveSelection(e) || !1,
                [eK],
            ),
        }),
        { expressionPickerView: td, shouldHideExpressionPicker: tu, handleOuterClick: th } = (0, eG.MD)(E, ey, C.id),
        { handleAutocompleteVisibilityChange: tm } = (0, eG.uW)(E, C.id),
        tg = (0, eG.NO)(ey),
        tp = (0, eG.Vu)(e6, E, ey),
        tA = (0, eG.C)({ editorRef: ey, disabled: ek, textValue: c, channelId: C.id, chatInputType: E, submit: e8 });
    (0, ev.R)(e5, C.guild_id, C.id);
    let [tf, tC] = i.useState(!1),
        tE = i.useCallback(() => {
            (th(), tC(!0));
        }, [th]),
        tx = tf || c.length > 0 || null != Q || X.length > 0,
        { editorHeaderHeight: tI, paddingTop: tS } = (0, V.z)({
            editorHeaderHeight: 122 * !!tx,
            paddingTop: 16 * !!tx,
            config: { tension: 120, friction: 15, clamp: !0 },
        }),
        ty = i.useRef(null),
        [tb, t_] = i.useState(!1),
        tv = i.useRef(!1),
        tj = i.useCallback(() => {
            tv.current = !0;
            let e = setTimeout(() => {
                tv.current && t_(!0);
            }, 100);
            return () => clearTimeout(e);
        }, []),
        tT = i.useCallback(() => {
            tv.current = !1;
            let e = setTimeout(() => {
                tv.current || t_(!1);
            }, 100);
            return () => clearTimeout(e);
        }, []),
        tN = i.useCallback(() => {
            (null != Y && I.A.remove(C.id, Y, ex.C.ChannelMessage), eo(C.id, { heroUploadId: null }));
        }, [C.id, Y]);
    return (0, l.jsx)(ec.Sv, {
        value: e5,
        children: (0, l.jsxs)(es.f5, {
            value: eh,
            children: [
                (0, l.jsxs)("div", {
                    ref: em,
                    className: a()(u, eW.gM),
                    onMouseDown: tE,
                    children: [
                        (0, l.jsx)("div", {
                            ref: ej,
                            onScroll: tl,
                            className: a()(eW.Ui, { [eW.k6]: !F }),
                            children: (0, l.jsxs)("div", {
                                className: a()(eW.vW, ez.vW),
                                children: [
                                    (0, l.jsxs)("div", {
                                        className: ez.rf,
                                        children: [
                                            (0, l.jsxs)(H.animated.div, {
                                                className: ez.ov,
                                                style: { height: tI, paddingTop: tS },
                                                children: [
                                                    null != Q
                                                        ? (0, l.jsx)(eJ, { file: et, onRemoveHeroImage: tN })
                                                        : null,
                                                    null != Q
                                                        ? null
                                                        : (0, l.jsx)(eY, {
                                                              channel: C,
                                                              onImageUploaded: (e) => eo(C.id, { heroUploadId: e }),
                                                              onFocus: () => tC(!0),
                                                          }),
                                                    eH
                                                        ? (0, l.jsx)(
                                                              eP,
                                                              {
                                                                  channel: C,
                                                                  className: ez.A$,
                                                                  containerClassName: ez.Py,
                                                                  placeholder: eV.intl.string(eV.t.Z8fYjO),
                                                                  spellCheck: e0,
                                                                  title: X,
                                                                  onChange: e1,
                                                                  onPlainTextChange: e2,
                                                                  onEnter: e3,
                                                              },
                                                              C.id,
                                                          )
                                                        : (0, l.jsx)("input", {
                                                              maxLength: 140,
                                                              className: ez.hz,
                                                              placeholder: eV.intl.string(eV.t.Z8fYjO),
                                                              value: X,
                                                              onChange: (e) => eo(C.id, { title: e.target.value }),
                                                          }),
                                                ],
                                            }),
                                            (0, l.jsx)("div", {
                                                className: ez.I6,
                                                children: (0, l.jsx)(z.vN, {
                                                    ringTarget: em,
                                                    ringClassName: eW.Rg,
                                                    children: (0, l.jsx)(eO.A, {
                                                        ref: ey,
                                                        id: g,
                                                        focused: x,
                                                        useSlate: eH,
                                                        textValue: c,
                                                        richValue: d,
                                                        disabled: ek,
                                                        placeholder: L,
                                                        required: p,
                                                        accessibilityLabel: f,
                                                        isPreviewing: (eR || eD) && ew,
                                                        channel: C,
                                                        type: w.oU.CREATE_ANNOUNCEMENT_POST,
                                                        canPasteFiles: eL,
                                                        uploadPromptCharacterCount: 4e3,
                                                        maxCharacterCount: D ?? e$,
                                                        allowNewLines: !0,
                                                        "aria-describedby": P,
                                                        onChange: S,
                                                        onResize: ts,
                                                        onBlur: b,
                                                        onFocus: v,
                                                        onKeyDown: j,
                                                        onSubmit: e6,
                                                        onTab: ta,
                                                        onEnter: tr,
                                                        onSpace: to,
                                                        onMoveSelection: tc,
                                                        onSelectionChanged: e7,
                                                        onMaybeShowAutocomplete: tt,
                                                        onHideAutocomplete: tn,
                                                        promptToUpload: N,
                                                        fontSize: eQ,
                                                        spellcheckEnabled: e0,
                                                        canOnlyUseTextCommands: !1,
                                                        "aria-labelledby": O,
                                                    }),
                                                }),
                                            }),
                                        ],
                                    }),
                                    (0, l.jsx)("div", {
                                        className: ez.KK,
                                        children: (0, l.jsx)(eF.A, {
                                            channelId: C.id,
                                            type: E,
                                            canAttachFiles: eL,
                                            ignoreUploadId: Y,
                                            smallAttachments: !0,
                                        }),
                                    }),
                                ],
                            }),
                        }),
                        (0, l.jsx)("div", { className: ez.yF }),
                        (0, l.jsxs)("div", {
                            className: ez.qr,
                            children: [
                                (0, l.jsxs)("div", {
                                    className: ez.j4,
                                    children: [
                                        (0, l.jsx)(eX, { channel: C }),
                                        (0, l.jsx)(eU.A, {
                                            type: w.oU.CREATE_ANNOUNCEMENT_POST,
                                            disabled: ek,
                                            channel: C,
                                            handleSubmit: e9,
                                            isEmpty: 0 === c.trim().length,
                                            showAllButtons: !0,
                                            expressionButtonsHidden: !1,
                                        }),
                                    ],
                                }),
                                (0, l.jsx)("div", {
                                    className: ez.j4,
                                    children: (0, l.jsx)("div", {
                                        ref: ty,
                                        className: ez.Qo,
                                        onMouseEnter: tj,
                                        onMouseLeave: tT,
                                        children: (0, l.jsx)(m.Y, {
                                            targetElementRef: ty,
                                            renderPopout: () =>
                                                (0, l.jsx)(eZ, { channelId: C.id, canCreateThread: e4 }),
                                            shouldShow: tb,
                                            autoInvert: !0,
                                            nudgeAlignIntoViewport: !0,
                                            position: "top",
                                            align: "right",
                                            children: (e) =>
                                                (0, l.jsx)(W.$, {
                                                    ...e,
                                                    onClick: () => {
                                                        e6(c);
                                                    },
                                                    disabled: 0 === c.length && 0 === X.length,
                                                    size: "sm",
                                                    "aria-label": eV.intl.string(eV.t.TXNS7S),
                                                    innerClassName: ez.jo,
                                                    text: (0, l.jsxs)("div", {
                                                        className: ez.f9,
                                                        children: [
                                                            (0, l.jsx)(q.E, {
                                                                variant: "body-sm/semibold",
                                                                color: "text-overlay-light",
                                                                children: eV.intl.string(eV.t.TXNS7S),
                                                            }),
                                                            (0, l.jsxs)("div", {
                                                                className: ez.pj,
                                                                children: [
                                                                    (0, l.jsx)($.SendMessageIcon, {
                                                                        size: "xs",
                                                                        color: "white",
                                                                    }),
                                                                    e4 && ed
                                                                        ? (0, l.jsx)(Z.ThreadIcon, {
                                                                              size: "xxs",
                                                                              color: "white",
                                                                              className: ez.Q5,
                                                                          })
                                                                        : null,
                                                                ],
                                                            }),
                                                        ],
                                                    }),
                                                }),
                                        }),
                                    }),
                                }),
                            ],
                        }),
                        (0, l.jsx)(ea.A, {
                            targetRef: em,
                            ref: te,
                            channel: C,
                            canMentionRoles: M,
                            canMentionChannels: R,
                            useNewSlashCommands: eH,
                            canOnlyUseTextCommands: !1,
                            canSendStickers: !0,
                            textValue: c,
                            focused: x,
                            expressionPickerView: td,
                            type: E,
                            editorRef: ey,
                            onSendMessage: e6,
                            onSendSticker: () => {},
                            onVisibilityChange: tm,
                            editorHeight: ti,
                            setValue: (e, t) => S?.(null, e, t),
                            position: G,
                        }),
                    ],
                }),
                tu
                    ? null
                    : (0, l.jsx)(eu.A, {
                          returnRef: e_,
                          positionTargetRef: em,
                          type: E,
                          onSelectGIF: tp,
                          onSelectEmoji: tg,
                          onSelectSticker: tA,
                          channel: C,
                          closeOnModalOuterClick: B,
                          parentModalKey: K,
                          position: "top",
                          align: "right",
                          positionLayerClassName: eW.BD,
                      }),
            ],
        }),
    });
});
function eZ(e) {
    let { channelId: t, canCreateThread: n } = e,
        i = er.useField("channelDrafts")[t],
        s = i?.createThread ?? !0,
        a = i?.publish ?? !0;
    return (0, l.jsxs)(J.W, {
        "data-menu-migrated": !0,
        "aria-label": eV.intl.string(eV.t["9WnJyo"]),
        navId: "send-announcement-options",
        onClose: eH.tEg,
        onSelect: eH.tEg,
        children: [
            (0, l.jsx)(X.sL, {
                id: "create-thread",
                label: eV.intl.string(eV.t.rBIGBL),
                checked: n && s,
                disabled: !n,
                action: () => {
                    eo(t, { createThread: !s });
                },
            }),
            (0, l.jsx)(X.sL, {
                id: "send-and-publish",
                label: eV.intl.string(eV.t.MFGE51),
                checked: a,
                action: () => {
                    eo(t, { publish: !a });
                },
            }),
        ],
    });
}
function eJ(e) {
    let { file: t, onRemoveHeroImage: n } = e,
        [s, a] = i.useState();
    i.useEffect(() => {
        if (null == t || !1 === ["image/jpeg", "image/png", "image/webp", "image/gif"].includes(t.type)) return;
        let e = URL.createObjectURL(t);
        return (
            a(e),
            () => {
                (a(void 0), URL.revokeObjectURL(e));
            }
        );
    }, [t]);
    let [r, o] = i.useState(!1),
        c = i.useCallback(() => {
            o(!0);
        }, []),
        d = i.useCallback(() => {
            o(!1);
        }, []);
    return null == s
        ? null
        : (0, l.jsxs)("div", {
              onMouseEnter: c,
              onMouseLeave: d,
              className: ez.Lb,
              "aria-hidden": !0,
              children: [
                  (0, l.jsx)("img", { src: s, alt: eV.intl.string(eV.t["2ePvR8"]), className: ez.c8 }),
                  r
                      ? (0, l.jsx)(ed.Ay, {
                            className: ez.jM,
                            children: (0, l.jsx)(ew.A, {
                                tooltip: eV.intl.string(eV.t.VjC21x),
                                onClick: n,
                                dangerous: !0,
                                children: (0, l.jsx)(Y.TrashIcon, {}),
                            }),
                        })
                      : null,
              ],
          });
}
function eX(e) {
    let { channel: t } = e;
    return (0, l.jsx)(eh.A, {
        "aria-label": eV.intl.string(eV.t["/IBYAq"]),
        className: ez.g$,
        size: "icon",
        color: "transparent",
        look: "blank",
        onChange: function (e) {
            let { files: n } = e.currentTarget;
            (null != n && (0, e_.R)(n, t, ex.C.ChannelMessage, { requireConfirm: !0, origin: "file_picker" }),
                (e.currentTarget.value = ""));
        },
        children: (0, l.jsx)(Q.FileUpIcon, {
            size: "custom",
            width: 20,
            height: 20,
            color: K.A.colors.INTERACTIVE_TEXT_DEFAULT,
        }),
    });
}
function eY(e) {
    let { channel: t, onImageUploaded: n, onFocus: s } = e,
        a = i.useRef(null),
        [r, o] = i.useState(!1),
        c = i.useCallback(() => {
            o(!0);
        }, []),
        d = i.useCallback(() => {
            o(!1);
        }, []);
    return (0, l.jsx)("div", {
        className: ez.qN,
        children: (0, l.jsx)(ee.m, {
            asContainer: !0,
            text: eV.intl.string(eV.t["/IBYAq"]),
            position: "top",
            children: (0, l.jsxs)(et.D, {
                className: ez.qN,
                onMouseOver: c,
                onMouseOut: d,
                onFocus: s,
                children: [
                    (0, l.jsx)(eg.Ay, {
                        ref: a,
                        onChange: async function (e, l) {
                            let i = await (0, ey.bX)(e, l.name, l.type),
                                s = (0, B.A)(),
                                a = { id: s, file: i, platform: eA.x.WEB, isThumbnail: !1, origin: "file_picker" };
                            (I.A.addFile({ file: a, channelId: t.id, draftType: ex.C.ChannelMessage }), n(s));
                        },
                        "aria-hidden": !0,
                        tabIndex: -1,
                        maxFileSizeBytes: eK.j,
                        onFileSizeError: () => (0, em.A)(eK.j),
                    }),
                    (0, l.jsx)(en.ImagePlusIcon, {
                        size: "md",
                        color: r ? K.A.colors.INTERACTIVE_TEXT_ACTIVE : K.A.colors.INTERACTIVE_TEXT_DEFAULT,
                    }),
                ],
            }),
        }),
    });
}
var eQ = n(664929),
    e0 = n(742287);
let e1 = i.memo(function (e) {
    let { className: t, channel: n, section: i } = e,
        s = null != i ? (0, eQ.Rg)(i) : null,
        r =
            null != s
                ? (0, l.jsx)(ee.m, {
                      __unsupportedReactNodeAsText: i?.name ?? "",
                      position: "top",
                      children: (0, l.jsx)(s, { channel: n, section: i, width: 24, height: 24 }),
                  })
                : null;
    return (0, l.jsx)("div", {
        className: a()(t, e0.i),
        children: (0, l.jsx)("div", { className: e0.K, children: r }),
    });
});
var e2 = n(520337),
    e3 = n(35277);
let e4 = (0, n(945810).mj)({
    kind: "user",
    name: "2026-02-announcement-composer",
    defaultConfig: { announcementComposer: !1 },
    variations: { 1: { announcementComposer: !0 } },
});
var e5 = n(319365),
    e7 = n(405651),
    e8 = n(151271),
    e6 = n(407278),
    e9 = n(81400),
    te = n(353182),
    tt = n(727875);
function tn(e) {
    let {
        bannerIcon: t,
        bannerHeader: n,
        bannerSubtext: i,
        textStyles: s,
        headerStyles: r,
        containerStyles: o,
        children: c,
    } = e;
    return (0, l.jsxs)("div", {
        className: a()(tt.Ew, o),
        children: [
            (0, l.jsxs)("div", {
                className: a()(tt.lt, s),
                children: [
                    null != t && ("string" == typeof t ? (0, l.jsx)("img", { src: t, alt: "", className: tt.q3 }) : t),
                    (0, l.jsxs)("div", {
                        className: tt._M,
                        children: [
                            (0, l.jsx)("div", { className: a()(tt.U_, r), children: n }),
                            null != i && (0, l.jsx)("div", { className: tt.mi, children: i }),
                        ],
                    }),
                ],
            }),
            (0, l.jsx)("div", { className: tt.uu, children: c }),
        ],
    });
}
var tl = n(206835),
    ti = n(46653),
    ts = n(696451),
    ta = n(229527),
    tr = n(340837),
    to = n(355097),
    tc = n(364634);
function td(e) {
    let { guild: t } = e,
        n = (0, tl.A)({ scrollPosition: to._F.GUILD_TAG });
    return (0, l.jsx)("div", {
        children: (0, l.jsx)(tn, {
            bannerIcon: (0, l.jsx)(te.ChatXIcon, { size: "lg", color: "currentColor", className: tc.q3 }),
            bannerHeader: eV.intl.format(eV.t.GgMwjk, { guildName: t?.name ?? "" }),
            bannerSubtext: eV.intl.string(eV.t.ONjwD5),
            textStyles: tc.cI,
            headerStyles: tc.U_,
            children: (0, l.jsx)(W.$, {
                variant: "primary",
                size: "sm",
                text: eV.intl.string(eV.t.Viksoo),
                onClick: () => n(),
            }),
        }),
    });
}
function tu(e) {
    let { guild: t } = e,
        { analyticsLocations: n } = (0, es.Ay)(ei.A.AUTOMOD_PROFILE_QUARANTINE_ALERT),
        [i, s] = (0, e9.j8)({ guildId: t?.id ?? "", analyticsLocations: n }),
        a = s ? eV.intl.string(eV.t["9ph2v7"]) : eV.intl.string(eV.t.ldh9Cg),
        r = s ? eV.intl.string(eV.t["/PGQf0"]) : eV.intl.string(eV.t.WikgZ1);
    return (0, l.jsx)("div", {
        children: (0, l.jsx)(tn, {
            bannerIcon: (0, l.jsx)(te.ChatXIcon, { size: "lg", color: "currentColor", className: tc.q3 }),
            bannerHeader: eV.intl.format(eV.t.kcYdTq, { guildName: t?.name ?? "" }),
            bannerSubtext: a,
            textStyles: tc.cI,
            headerStyles: tc.U_,
            children: (0, l.jsx)(W.$, {
                variant: "primary",
                size: "sm",
                text: r,
                onClick: function () {
                    i();
                },
            }),
        }),
    });
}
function th(e) {
    let { guild: t } = e,
        n = (0, h.bG)(
            [ti.default, ts.Ay],
            () => {
                if (null == t) return new Set();
                let e = ti.default.getId();
                return (0, ta.wj)(ts.Ay.getMember(t.id, e));
            },
            [t],
        );
    return n.has(tr.D.AUTOMOD_QUARANTINED_USERNAME_OR_GUILD_NICKNAME) || n.has(tr.D.AUTOMOD_QUARANTINED_BIO)
        ? (0, l.jsx)(tu, { guild: t })
        : n.has(tr.D.AUTOMOD_QUARANTINED_SERVER_TAG)
          ? (0, l.jsx)(td, { guild: t })
          : (0, l.jsx)(tu, { guild: t });
}
var tm = n(316031),
    tg = n(870136),
    tp = n(60270),
    tA = n(576470),
    tf = n(496431),
    tC = n(592713),
    tE = n(264388),
    tx = n(534514),
    tI = n(542290);
function tS(e) {
    let { onClose: t, guildName: n } = e;
    return (0, l.jsxs)("div", {
        className: tI.kL,
        children: [
            (0, l.jsx)("div", {
                className: tI.zc,
                children: (0, l.jsx)(tp.ClockWarningIcon, {
                    size: "custom",
                    color: "currentColor",
                    className: tI.Kk,
                    width: 20,
                    height: 20,
                }),
            }),
            (0, l.jsxs)("div", {
                className: tI.wx,
                children: [
                    (0, l.jsx)(tx.D, {
                        variant: "heading-sm/semibold",
                        className: tI.TK,
                        children: eV.intl.string(eV.t.LIIyeE),
                    }),
                    (0, l.jsx)(q.E, {
                        variant: "body-sm/normal",
                        children: eV.intl.format(eV.t["4/6vQh"], { guildName: n }),
                    }),
                    (0, l.jsx)("div", {
                        "data-button-hoisted-classname-wrapper": !0,
                        className: tI.x6,
                        children: (0, l.jsx)(W.$, {
                            variant: "primary",
                            text: eV.intl.string(eV.t.BddRzS),
                            onClick: t,
                        }),
                    }),
                ],
            }),
        ],
    });
}
var ty = n(200700),
    tb = n(481161);
function t_(e) {
    let { guild: t, disabledUntil: n } = e,
        [s, a] = (0, tE.n)(t.id);
    return (
        !(function (e) {
            let { communicationDisabledUntil: t, userId: n, guildId: l } = e ?? {},
                s = (0, tf.A)(null != t ? Date.parse(t) : Date.now()).seconds,
                a = (0, i.useRef)(null);
            (0, i.useEffect)(
                () =>
                    null == e || null == l || null == n
                        ? void clearTimeout(a.current)
                        : (s <= 0 &&
                              null == a.current &&
                              (a.current = setTimeout(() => {
                                  tC.A.clearGuildMemberTimeout(l, n);
                              }, 1e3)),
                          () => {
                              null != a.current && (clearTimeout(a.current), (a.current = null));
                          }),
                [l, n, s, t, e],
            );
        })((0, h.bG)([ts.Ay, ti.default], () => ts.Ay.getMember(t.id, ti.default.getId()), [t.id])),
        (0, l.jsxs)("div", {
            children: [
                s ? (0, l.jsx)(tS, { onClose: () => a(t.id), guildName: t.name }) : null,
                (0, l.jsx)(tn, {
                    bannerIcon: (0, l.jsx)(tp.ClockWarningIcon, {
                        size: "md",
                        color: "currentColor",
                        className: tb.q3,
                    }),
                    bannerHeader: eV.intl.string(eV.t["9UoK6Y"]),
                    bannerSubtext: eV.intl.format(eV.t["4ZwD5G"], { link: ty.MO }),
                    textStyles: tb.cI,
                    headerStyles: tb.U_,
                    children: (0, l.jsx)(q.E, {
                        variant: "body-sm/semibold",
                        children: (0, l.jsx)(tA.A, { deadline: new Date(n), showUnits: !0, stopAtOneSec: !0 }),
                    }),
                }),
            ],
        })
    );
}
var tv = n(885071),
    tj = n(39738),
    tT = n(513609),
    tN = n(892414),
    tM = n(399162),
    tR = n(636107),
    tD = n(273692);
function tk() {
    return (0, l.jsx)(tn, {
        textStyles: tD.U,
        bannerIcon: (0, l.jsx)(tM.ClipsIcon, { size: "lg" }),
        bannerHeader: eV.intl.string(tR.default.unC18Z),
        bannerSubtext: eV.intl.string(tR.default["7mR8Bv"]),
    });
}
var tL = n(982024),
    tP = n(458914),
    tO = n(382287),
    tU = n(959698),
    tG = n(521427),
    tw = n(751258),
    tF = n(451909),
    tH = n(926262),
    tB = n(730276),
    tK = n(537174),
    tV = n(973196),
    tz = n(313855),
    tW = n(308718);
function tq() {
    return (0, l.jsx)(tn, {
        containerStyles: tW.k,
        bannerHeader: eV.intl.string(tz.default.e7ydX0),
        bannerSubtext: eV.intl.string(tz.default.POfugg),
    });
}
var t$ = n(591563),
    tZ = n(3137),
    tJ = n(559908);
n(142703);
var tX = n(765671),
    tY = n(741961),
    tQ = n(459793),
    t0 = n(103640);
function t1(e, t) {
    return e === t || (e?.channelId === t?.channelId && e?.value === t?.value && e?.multiplier === t?.multiplier);
}
var t2 = n(93219);
let t3 = i.memo(function (e) {
        let { channelId: t, width: n } = e,
            s = (0, h.bG)([_.Ay], () => _.Ay.useReducedMotion),
            a = (0, h.bG)([tJ.Ay], () => tJ.Ay.getMostRecentMessageCombo(t), [t]),
            [r, o] = i.useState(!1);
        i.useEffect(() => {
            if (a?.displayed) return;
            (o(!1),
                setImmediate(() => {
                    o((null != a ? (0, t0.RL)(a.combo) : 0) > 0);
                }));
            let e = setTimeout(() => {
                (o(!1), null != a && (0, t$.Nu)(a));
            }, 2e3);
            return () => clearTimeout(e);
        }, [a]);
        let c = null != a ? "100%" : "200%",
            d = (0, V.z)(
                {
                    opacity: +!!r,
                    translateY: r ? "0" : c,
                    pointerEvents: "none",
                    width: n,
                    config: s ? H.config.stiff : H.config.slow,
                },
                "animate-always",
            );
        return (
            null != a &&
            (0, l.jsx)(H.animated.div, {
                className: t2.Gi,
                style: d,
                children: (0, l.jsx)(q.E, {
                    className: t2.fX,
                    variant: "body-sm/semibold",
                    children: (0, t0.RL)(a.combo),
                }),
            })
        );
    }),
    t4 = i.memo(function (e) {
        let { value: t, multiplier: n } = e,
            { color: s, square: r, flair: o } = i.useMemo(() => (0, t0.HN)(n), [n]);
        return (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(q.E, { className: t2.iR, variant: "body-sm/semibold", children: t }),
                (0, l.jsxs)("div", {
                    className: t2._Z,
                    style: { color: s },
                    children: [
                        (0, l.jsx)(q.E, {
                            className: t2.On,
                            style: { color: s },
                            variant: "body-sm/semibold",
                            children: eV.intl.format(eV.t["6bgVlq"], { multiplier: n }),
                        }),
                        r &&
                            (0, l.jsxs)(l.Fragment, {
                                children: [
                                    (0, l.jsx)("div", { className: a()(t2.QA, t2.kb), style: { backgroundColor: s } }),
                                    (0, l.jsx)("div", { className: a()(t2.QA, t2.pG), style: { backgroundColor: s } }),
                                ],
                            }),
                        o &&
                            (0, l.jsxs)(l.Fragment, {
                                children: [
                                    (0, l.jsx)("div", {
                                        className: a()(t2.ox, t2.kb),
                                        children: (0, l.jsx)(tQ.A, { width: 24, height: 24 }),
                                    }),
                                    (0, l.jsx)("div", {
                                        className: a()(t2.ox, t2.pG),
                                        children: (0, l.jsx)(tQ.A, { width: 24, height: 24 }),
                                    }),
                                ],
                            }),
                        1 === n &&
                            (0, l.jsx)(q.E, {
                                className: t2.uN,
                                variant: "body-sm/semibold",
                                children: eV.intl.string(eV.t.b5Cpof),
                            }),
                    ],
                }),
            ],
        });
    }),
    t5 = i.memo(function (e) {
        let t,
            { channelId: n } = e,
            s = (0, h.bG)([ti.default], () => ti.default.getId()),
            a = (0, h.bG)([tY.A], () => tY.A.isTyping(n, s), [n, s]),
            r = (0, h.bG)([tZ.A], () => tZ.A.isEnabled()),
            o = (0, h.bG)([tJ.Ay], () => tJ.Ay.isComboing(s, n), [n, s]),
            { ref: c, width: d = 0 } = (0, tX.Ay)(),
            [u, m] = i.useState(!1),
            g =
                ((t = (0, h.bG)([tZ.A], () => !!tZ.A.isEnabled() && tZ.A.combosEnabled)),
                (0, h.bG)(
                    [tJ.Ay, ti.default],
                    () => (t ? tJ.Ay.getUserCombo(ti.default.getId(), n) : void 0),
                    [n, t],
                    t1,
                )),
            p = r && o && a;
        i.useEffect(() => {
            p && m(!0);
            let e = setTimeout(() => m(p), 1e3);
            return () => clearTimeout(e);
        }, [p]);
        let A = (0, V.z)({
                opacity: +!!u,
                transform: u ? "translateY(0)" : "translateY(100%)",
                pointerEvents: "none",
                config: H.config.stiff,
            }),
            f = i.useMemo(() => g ?? { value: 0, multiplier: 1 }, [g]),
            C = i.useRef(f);
        i.useEffect(() => {
            (f.multiplier > 1 || f.value > 0) && (C.current = f);
        }, [f]);
        let { multiplier: E, value: x } = i.useMemo(
            () => ({ value: p ? f.value : C.current.value, multiplier: p ? f.multiplier : C.current.multiplier }),
            [p, f, C],
        );
        return (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(t3, { channelId: n, width: d }),
                (0, l.jsx)(H.animated.div, {
                    ref: c,
                    className: t2.p_,
                    style: A,
                    children: (0, l.jsx)(t4, { value: x, multiplier: E }),
                }),
            ],
        });
    });
var t7 = n(208343),
    t8 = n(31408),
    t6 = n(810685),
    t9 = n(806621),
    ne = n(596344);
let nt = function (e, t) {
    let n = (0, t9.r)(t),
        l = (0, h.bG)([ne.A], () => ne.A.getMessages(t.id).length > 0, [t]);
    return null != e && e.hasFlag(eH.nhx.QUARANTINED) && n && !l;
};
var nn = n(831502);
let nl = function () {
    return (0, l.jsx)(tn, {
        bannerIcon: (0, l.jsx)(t6.M, { alt: "", width: 80, height: 40 }),
        bannerHeader: eV.intl.string(eV.t.EouHwv),
        bannerSubtext: eV.intl.format(eV.t.PThBel, { appealLink: nn.q }),
    });
};
var ni = n(118517),
    ns = n(853145),
    na = n(226698),
    nr = n(964079),
    no = n(985632);
let nc = function (e) {
    let { channelId: t } = e,
        n = i.useCallback(() => {
            na.A.reopenModReport(t);
        }, [t]);
    return (0, l.jsx)(tn, {
        bannerHeader: (0, l.jsx)(q.E, {
            variant: "body-md/medium",
            color: "text-muted",
            children: eV.intl.string(nr.default["0eUUeF"]),
        }),
        headerStyles: no.U,
        containerStyles: no.c,
        children: (0, l.jsx)(W.$, {
            variant: "secondary",
            size: "sm",
            text: eV.intl.string(nr.default["6quCi9"]),
            onClick: n,
        }),
    });
};
var nd = n(631576),
    nu = n(728321),
    nh = n(799704),
    nm = n(580745),
    ng = n(576705),
    np = n(994500),
    nA = n(309010),
    nf = n(287809),
    nC = n(129230),
    nE = n(147036),
    nx = n(234320),
    nI = n(203982),
    nS = n(661191),
    ny = n(710272),
    nb = n(137577),
    n_ = n(47167),
    nv = n(480870),
    nj = n(390756),
    nT = n(178653),
    nN = n(626977),
    nM = n(549400);
function nR() {
    return (0, l.jsxs)("div", {
        className: nM.kL,
        children: [
            (0, l.jsx)("div", { className: a()(nM.v9, nM.KJ) }),
            (0, l.jsx)("div", { className: a()(nM.v9, nM.rx) }),
        ],
    });
}
var nD = n(152465),
    nk = n(544990),
    nL = n(678655),
    nP = n(858899),
    nO = n(336590),
    nU = n(190857),
    nG = n(378570),
    nw = n(138298),
    nF = n(260771);
function nH(e) {
    let { channel: t } = e,
        n = (0, nO.k)(),
        s = (0, h.bG)([nf.default], () => nf.default.getUser(t.getRecipientId())),
        a = i.useCallback(() => {
            (0, nP.P0)({ text: eV.intl.string(eV.t["EDYbS+"]), variant: "critical" });
        }, []),
        r = i.useCallback(() => {
            nw.A.closeChannelSidebar(nh.fe);
        }, []),
        o = i.useCallback(() => {
            (nw.A.closeChannelSidebar(nh.fe), n && (0, nG.iN)(t.id));
        }, [t.id, n]),
        {
            acceptMessageRequest: c,
            rejectMessageRequest: d,
            isAcceptLoading: u,
            isRejectLoading: m,
            isUserProfileLoading: g,
            isOptimisticAccepted: p,
            isOptimisticRejected: A,
        } = (0, nU.t)({ user: s, onAcceptSuccess: o, onRejectSuccess: r, onError: a }),
        f = u || m || g || p || A;
    return (0, l.jsxs)("div", {
        className: nF.kL,
        children: [
            (0, l.jsx)(q.E, {
                className: nF.VA,
                variant: "body-md/medium",
                color: "text-muted",
                children: eV.intl.string(eV.t.YQ0uUE),
            }),
            (0, l.jsxs)("div", {
                className: nF.o1,
                children: [
                    (0, l.jsx)(W.$, {
                        variant: "secondary",
                        size: "sm",
                        text: eV.intl.string(eV.t.BVN4pL),
                        onClick: () => d(t.id),
                        disabled: f,
                        loading: m || A,
                    }),
                    (0, l.jsx)(W.$, {
                        variant: "primary",
                        size: "sm",
                        text: eV.intl.string(eV.t.Kz8Pwr),
                        onClick: () => c(t.id),
                        disabled: f,
                        loading: u || g || p,
                    }),
                ],
            }),
        ],
    });
}
var nB = n(698279),
    nK = n(381941),
    nV = n(650583),
    nz = n(999900);
function nW(e) {
    e.preventDefault();
}
let nq = /^\+(?!\w+):?(?!:)(\w+)?:?$/;
function n$(e) {
    let { isSidebar: t, ...n } = e;
    return t ? (0, l.jsx)("section", { ...n, role: "complementary" }) : (0, l.jsx)("main", { ...n });
}
function nZ(e) {
    let { ref: t, ...n } = e;
    return (0, l.jsx)(nJ, { ...n, ref: t });
}
nZ.displayName = "ChannelTextAreaForm";
class nJ extends i.PureComponent {
    focusEditor() {
        this.editorRef?.focus();
    }
    submit() {
        this.editorRef?.submit();
    }
    isFirstChange = !0;
    editorRef = null;
    state = { ...(0, F.ur)(ex.A.getDraft(this.props.channel.id, ex.C.ChannelMessage)), contentWarningProps: null };
    disconnectCaptureComposer;
    componentDidMount() {
        (ex.A.addChangeListener(this.draftDidChange), (this.disconnectCaptureComposer = (0, G.xJ)(this)));
    }
    componentWillUnmount() {
        (ex.A.removeChangeListener(this.draftDidChange), this.disconnectCaptureComposer?.());
    }
    componentDidUpdate(e, t) {
        let { channel: n } = this.props,
            { textValue: l } = this.state;
        if (e.channel.id !== n.id) return void this.draftDidChange(this.props);
        if (e.hasModalOpen && !this.props.hasModalOpen) {
            let e = ex.A.getDraft(n.id, ex.C.ChannelMessage);
            e !== l && this.setState((0, F.ur)(e));
        }
        t.textValue.length < 2e3 && l.length >= 2e3 && nC.default.track(eH.HAw.MESSAGE_LENGTH_LIMIT_REACHED, {});
    }
    draftDidChange = (() => {
        var e = this;
        return function () {
            let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e.props,
                { textValue: n } = e.state,
                l = ex.A.getDraft(t.channel.id, ex.C.ChannelMessage);
            n !== l &&
                ("" === l || "" === n) &&
                e.setState((0, F.ur)(l), () => {
                    if (n !== l) {
                        let { onFocus: t } = e.props;
                        t?.();
                    }
                });
        };
    })();
    handleKeyDown = (e) => {
        let { keyboardModeEnabled: t, onKeyDown: n, channel: l } = this.props,
            i = e.shiftKey || e.altKey || e.ctrlKey || e.metaKey,
            s = 0 !== this.state.textValue.length;
        switch (e.key) {
            case nV.dh.DELETE:
            case nV.dh.BACKSPACE:
                return void this.handleIncrementCombo("", 1);
            case nV.dh.ARROW_UP:
                if (i || s) return;
                if ((e.preventDefault(), t))
                    eS.A.getUploadCount(l.id, ex.C.ChannelMessage) > 0
                        ? nI._.dispatchToLastSubscribed(eH.jej.FOCUS_ATTACHMENT_AREA)
                        : nI._.dispatchToLastSubscribed(eH.jej.FOCUS_MESSAGES, { atEnd: !0 });
                else {
                    let { channel: e } = this.props,
                        t = ne.A.getLastChatCommandMessage(e.id),
                        n = ne.A.getLastEditableMessage(e.id);
                    null != t && null != n
                        ? nS.default.compare(n.id, t.id) > 0
                            ? this.handleEditLastMessage(n)
                            : this.handleRecallLastCommand(t)
                        : null != t
                          ? this.handleRecallLastCommand(t)
                          : null != n && this.handleEditLastMessage(n);
                }
                return;
            case nV.dh.ESCAPE:
                if (i || e.target !== e.currentTarget) return;
                if ((e.preventDefault(), t)) return void (0, b.Bm)();
                if (eS.A.getUploadCount(l.id, ex.C.ChannelMessage) > 0)
                    return void I.A.clearAll(l.id, ex.C.ChannelMessage);
        }
        n?.(e, s);
    };
    handleEditLastMessage(e) {
        let { channel: t } = this.props;
        (E.A.startEditMessageRecord(t.id, e), v.Ay.trackWithMetadata(eH.HAw.MESSAGE_EDIT_UP_ARROW));
    }
    handleRecallLastCommand(e) {
        if (null == e.interactionData) return;
        let { channel: t } = this.props,
            { commandKey: n, interactionOptions: l } = (0, P.Ez)(e.interactionData),
            { command: i, application: s } = D.EW({ channel: t, type: "channel" }, n);
        if (null != i) {
            let e =
                null != s
                    ? {
                          type: L.Hf.APPLICATION,
                          id: s.id,
                          icon: s.icon,
                          name: s?.bot?.username ?? s.name,
                          application: s,
                      }
                    : null;
            M.Gf({
                channelId: t.id,
                command: i,
                section: e,
                location: L.Oh.RECALL,
                initialValues: (0, R.DB)(i, l ?? []),
                commandOrigin: L.iw.CHAT,
            });
        }
    }
    handleIncrementCombo = (e, t) => {
        if (!this.props.poggermodeEnabled) return;
        let n = this.props.channel.id,
            l = ti.default.getId(),
            i = tJ.Ay.getUserCombo(l, n),
            s = (i?.value ?? 0) + 1;
        (0, t$.oG)({ channelId: n, userId: l, value: null != e ? e.length : s, multiplier: t });
    };
    handleTextareaChange = (e, t, n) => {
        let {
            keyboardModeEnabled: l,
            chatInputType: i,
            channel: { id: s },
        } = this.props;
        if (i === w.oU.NORMAL && s !== nA.Ay.getChannelId()) return;
        C.A.changeDraft(s, t, ex.C.ChannelMessage);
        let a = "" !== t && n !== this.state.richValue,
            r = a && !nq.test(t) && !t.startsWith("/") && (!this.isFirstChange || t !== this.state.textValue);
        ((this.isFirstChange = !1),
            r && this.state.textValue.length < t.length && this.handleIncrementCombo(),
            r ? x.A.startTyping(s) : "" === t && x.A.stopTyping(s),
            a && l && (0, b.Bm)(),
            this.setState({ textValue: t, richValue: n }));
    };
    handleSendMessage = async (e) => {
        let {
            value: t,
            uploads: n,
            stickers: l,
            command: i,
            commandOptionValues: s,
            isGif: a,
            gifMetadata: r,
            components: o,
            announcementSendOptions: c,
        } = e;
        if (0 === (t = t.trim()).length && (null == l || 0 === l.length) && (null == n || 0 === n.length))
            return Promise.resolve({ shouldClear: !1, shouldRefocus: !0 });
        let { guild: d, channel: h, pendingReply: m, chatInputType: g } = this.props,
            p = !1;
        if (null != i) {
            if (i.inputType === L.y$.BUILT_IN_INTEGRATION)
                return (
                    nI._.dispatch(eH.jej.SHAKE_APP, { duration: 200, intensity: 2 }),
                    Promise.resolve({ shouldClear: !1, shouldRefocus: !0 })
                );
            let e = k.A.getCommandOrigin(h.id);
            if (null == e || e === L.iw.CHAT) {
                let { isAuthorized: e } = await (0, U.q)({
                    applicationId: i.applicationId,
                    channel: h,
                    commandIntegrationTypes: i.integration_types,
                });
                if (!e) return Promise.resolve({ shouldClear: !1, shouldRefocus: !0 });
            } else if (e === L.iw.APPLICATION_LAUNCHER || e === L.iw.IMAGE_RECS_MENU || e === L.iw.IMAGE_RECS_SUBMENU) {
                let { location: t, sectionName: n } = (0, nj.bV)(i) ?? {},
                    l = e === L.iw.APPLICATION_LAUNCHER ? T.A.lastShownEntrypoint() : N.s4.TEXT,
                    { isAuthorized: s } = await (0, U.q)({
                        applicationId: i.applicationId,
                        channel: h,
                        commandIntegrationTypes: i.integration_types,
                        appLauncherContext: { location: t, sectionName: n, entrypoint: l },
                    });
                if (!s) return Promise.resolve({ shouldClear: !1, shouldRefocus: !0 });
                (0, nj.My)(i);
            }
            let n = await (0, O.A)({ command: i, optionValues: s ?? {}, context: { guild: d, channel: h } });
            if (i.inputType !== L.y$.BUILT_IN_TEXT) return Promise.resolve({ shouldClear: !0, shouldRefocus: !0 });
            null != n && ((t = null != n.content && "" !== n.content ? n.content : t), (p = !0 === n.tts));
        }
        return (0, ny.i)({
            openWarningPopout: (e) => this.setState({ contentWarningProps: e }),
            type: this.props.chatInputType,
            content: t,
            hasStickers: null != l && l.length > 0,
            hasAttachments: null != n && n.length > 0,
            channel: h,
        }).then((e) => {
            let { valid: s, failureReason: A } = e;
            if (!s)
                if (A === eH.X8x.SLOWMODE_COOLDOWN)
                    return (
                        nI._.dispatch(eH.jej.SHAKE_APP, { duration: 200, intensity: 2 }),
                        nI._.dispatch(eH.jej.EMPHASIZE_SLOWMODE_COOLDOWN),
                        { shouldClear: !1, shouldRefocus: !0 }
                    );
                else return { shouldClear: !1, shouldRefocus: !1 };
            let f = (0, tw.S)(t, { channel: h, isEdit: !1 });
            null != f && (null != f.content && (t = f.content), null != f.tts && (p = f.tts));
            let x = tF.Ay.parse(h, t);
            ((x.tts = x.tts || p), null != o && ((x.content = ""), (x.components = o)));
            let S = {
                ...E.A.getSendMessageOptions({
                    content: t,
                    channelId: h.id,
                    uploads: n,
                    stickers: l,
                    command: i,
                    isGif: a,
                    pendingReply: m,
                    scheduledTimestamp: this.props.scheduledMessageDraft?.scheduledTimestamp,
                }),
                location: nK.Hx.CHAT_INPUT,
            };
            if (
                (null != c && (S.announcementSendOptions = c),
                null != r && (S.gifMetadata = r),
                null != o && (S.flags = (0, u.UI)(S.flags ?? 0, eH.pr7.IS_COMPONENTS_V2)),
                a)
            )
                return (E.A.sendMessage(h.id, x, void 0, S), (0, ni.Jx)(h.id), { shouldClear: !1, shouldRefocus: !0 });
            function y() {
                ("" !== t &&
                    "" === ex.A.getDraft(h.id, ex.C.ChannelMessage) &&
                    C.A.saveDraft(h.id, t, ex.C.ChannelMessage),
                    null != n &&
                        n.length > 0 &&
                        0 === eS.A.getUploadCount(h.id, ex.C.ChannelMessage) &&
                        I.A.setUploads({ channelId: h.id, uploads: n, draftType: ex.C.ChannelMessage }));
            }
            let b = !1;
            if (null != n && n.length > 0) {
                let e = (0, tO.LJ)(n);
                if ((0, tO.fJ)({ files: e, guildId: d?.id }))
                    return ((0, e_.V)(h, e), { shouldClear: !1, shouldRefocus: !1 });
                ((S.eagerDispatch = !1),
                    (S.attachmentsToUpload = n),
                    (S.onAttachmentUploadError = (e, t, n) => {
                        (0, tP.k)({ file: e, guildId: h.getGuildId(), analyticsLocations: [], code: t, reason: n }) &&
                            y();
                    }),
                    n.some((e) => e.isPreparing) &&
                        ((b = !0),
                        (0, tL.bH)({
                            message: {
                                channelId: h.id,
                                content: x.content,
                                tts: x.tts,
                                messageReference: S.messageReference,
                            },
                            items: n,
                            send: (e) => {
                                let { nonce: t, uploader: n } = e;
                                return (async function (e) {
                                    let { channel: t, message: n, options: l, nonce: i, pendingUploadId: s } = e,
                                        a = (0, tO.LJ)(l.attachmentsToUpload ?? []);
                                    if ((0, tO.fJ)({ files: a, guildId: t.getGuildId() }))
                                        throw ((0, e_.V)(t, a), new tL.MV("Prepared attachments exceed upload limits"));
                                    let r = { failed: !1, explained: !1 };
                                    if (
                                        (await E.A.sendMessage(t.id, n, void 0, {
                                            ...l,
                                            nonce: i,
                                            pendingUploadId: s,
                                            onAttachmentUploadError: (e, n, l) => {
                                                ((r.failed = !0),
                                                    (r.explained = (0, tP.k)({
                                                        file: e,
                                                        guildId: t.getGuildId(),
                                                        analyticsLocations: [],
                                                        code: n,
                                                        reason: l,
                                                    })));
                                            },
                                        }),
                                        r.explained)
                                    )
                                        throw new tL.MV("Attachment upload failed");
                                    if (r.failed) throw Error("Attachment upload failed");
                                })({ channel: h, message: x, options: S, nonce: t, pendingUploadId: n.id });
                            },
                        })),
                    I.A.clearAll(h.id, ex.C.ChannelMessage));
            }
            return (
                b ||
                    E.A.sendMessage(h.id, x, void 0, S).catch((e) => {
                        throw ((null != S.scheduledTimestamp || !1 === S.eagerDispatch) && y(), e);
                    }),
                this.setState((0, F.N3)()),
                (0, ni.Jx)(h.id),
                (0, nd.x5)(h.id, g.drafts.type),
                { shouldClear: !0, shouldRefocus: !0 }
            );
        });
    };
    handleSetValue = (e) => {
        let t = this.editorRef?.getSlateEditor();
        null != t && (e3.b.select(t, []), t.insertText(e), this.editorRef?.focus());
    };
    renderAttachButton = (e, t) =>
        (0, l.jsx)(e2.A, {
            className: t,
            channel: this.props.channel,
            draftType: ex.C.ChannelMessage,
            editorTextContent: this.state.textValue,
            setValue: this.handleSetValue,
            canOnlyUseTextCommands: e,
            chatInputType: this.props.chatInputType,
        });
    renderApplicationCommandIcon = (e, t, n) =>
        (0, l.jsx)(e1, { className: n, command: e, section: t, channel: this.props.channel });
    render() {
        let {
                channel: e,
                focused: t,
                onBlur: n,
                onFocus: i,
                onResize: s,
                highlighted: a,
                pendingReply: r,
                chatInputType: c,
                placeholder: d,
                accessibilityLabel: u,
                shakeIntensity: h,
                poggermodeEnabled: p,
                scheduledMessageDraft: A,
                announcementComposerEnabled: f,
            } = this.props,
            { contentWarningProps: C } = this.state,
            E =
                e.type === eH.rbe.GUILD_ANNOUNCEMENT && f
                    ? (0, l.jsx)(e$, {
                          ref: this.props.refInstance,
                          textValue: this.state.textValue,
                          richValue: this.state.richValue,
                          focused: t,
                          className: nz.gM,
                          channel: e,
                          placeholder: d,
                          accessibilityLabel: u,
                          pendingReply: r,
                          type: w.oU.CREATE_ANNOUNCEMENT_POST,
                          onChange: this.handleTextareaChange,
                          onSubmit: this.handleSendMessage,
                          onResize: s,
                          onFocus: i,
                          onBlur: n,
                          onKeyDown: this.handleKeyDown,
                          renderAttachButton: this.renderAttachButton,
                          renderApplicationCommandIcon: this.renderApplicationCommandIcon,
                          promptToUpload: e_.R,
                          highlighted: a,
                          setEditorRef: (e) => (this.editorRef = e),
                      })
                    : (0, l.jsx)(eG.Ay, {
                          ref: this.props.refInstance,
                          textValue: this.state.textValue,
                          richValue: this.state.richValue,
                          focused: t,
                          className: nz.gM,
                          channel: e,
                          placeholder: d,
                          accessibilityLabel: u,
                          pendingReply: r,
                          type: c,
                          onChange: this.handleTextareaChange,
                          onSubmit: this.handleSendMessage,
                          onResize: s,
                          onFocus: i,
                          onBlur: n,
                          onKeyDown: this.handleKeyDown,
                          renderAttachButton: this.renderAttachButton,
                          renderApplicationCommandIcon: this.renderApplicationCommandIcon,
                          promptToUpload: e_.R,
                          highlighted: a,
                          setEditorRef: (e) => (this.editorRef = e),
                          scheduledMessageDraft: A,
                      });
        return (0, l.jsx)(m.Y, {
            targetElementRef: this.props.refInstance,
            position: "top",
            onRequestClose: () => {
                (C?.onCancel?.(), this.setState({ contentWarningProps: null }));
            },
            shouldShow: null != C,
            renderPopout: (e) => {
                let { closePopout: t } = e;
                return (
                    o()(null != C, "ChannelTextAreaForm > Popout > renderPopout: contentWarningProps cannot be null"),
                    (0, l.jsx)(tH.A, { onClose: t, ...C })
                );
            },
            children: () =>
                p ? (0, l.jsx)(g.b, { isShaking: h > 0, intensity: h, className: nz.Xn, children: E }) : E,
        });
    }
}
class nX extends i.PureComponent {
    static getDerivedStateFromProps(e, t) {
        let { channel: n } = e,
            { currentChannelId: l } = t;
        return n.id !== l
            ? { textAreaFocused: null != n && !c.Fr && ng.A.can(eH.xBc.SEND_MESSAGES, n), currentChannelId: n.id }
            : null;
    }
    containerDomRef = i.createRef();
    refToChannelTextAreaFormComponent = i.createRef();
    inputFormRef = i.createRef();
    state = { textAreaFocused: !1, textAreaHighlighted: !1, currentChannelId: this.props.channel.id };
    dispatchGroupRef = i.createRef();
    componentDidMount() {
        nI._.subscribe(eH.jej.FOCUS_CHANNEL_TEXT_AREA, this.handleRequestFocus);
    }
    componentDidUpdate(e) {
        (this.props.isEditing !== e.isEditing || this.props.hasModalOpen !== e.hasModalOpen) &&
            (this.props.isEditing || this.props.hasModalOpen ? this.handleInputBlur() : this.handleInputFocus());
    }
    componentWillUnmount() {
        nI._.unsubscribe(eH.jej.FOCUS_CHANNEL_TEXT_AREA, this.handleRequestFocus);
    }
    handleRequestFocus = (e) => {
        e.channelId === this.props.channel.id &&
            (this.state.textAreaFocused
                ? this.refToChannelTextAreaFormComponent.current?.focusEditor()
                : this.setState({ textAreaFocused: !0 }));
    };
    handleInputFocus = (e) => {
        (this.dispatchGroupRef.current?.bumpDispatchPriority(),
            e?.highlight != null
                ? this.setState({ textAreaFocused: !0, textAreaHighlighted: e?.highlight })
                : this.setState({ textAreaFocused: !0 }),
            e?.wasEnterPressed &&
                (e?.event?.preventDefault(), this.refToChannelTextAreaFormComponent.current?.submit()));
    };
    handleInputBlur = () => {
        (document.hasFocus() || this.props.hasModalOpen) &&
            this.setState({ textAreaFocused: !1, textAreaHighlighted: !1 });
    };
    handleInputKeyDown = (e, t) => {
        (this.state.textAreaHighlighted && this.setState({ textAreaHighlighted: !1 }), t || this._handleMoveToPane(e));
    };
    handleKeyDown = (e) => {
        this.inputFormRef.current?.contains(e.target) || this._handleMoveToPane(e);
    };
    _handleMoveToPane = (e) => {
        let { keyboardModeEnabled: t, chatInputType: n, channel: l } = this.props;
        if (t)
            switch (e.key) {
                case nV.dh.ARROW_LEFT:
                    n === w.oU.SIDEBAR &&
                        nI._.dispatch(eH.jej.FOCUS_CHANNEL_TEXT_AREA, { channelId: nA.Ay.getChannelId() });
                    return;
                case nV.dh.ARROW_RIGHT:
                    n === w.oU.NORMAL &&
                        nI._.dispatch(eH.jej.FOCUS_CHANNEL_TEXT_AREA, {
                            channelId: nh.Ay.getCurrentSidebarChannelId(l.id),
                        });
            }
    };
    handleOpenExpressionPicker = (e) => {
        let { activeView: t } = e;
        (0, e8.bf)(t, this.props.chatInputType, this.props.channel.id);
    };
    openEmojiPacks = (e) => {
        let { channel: t, chatInputType: n, announcementComposerEnabled: l } = this.props,
            i = t.type === eH.rbe.GUILD_ANNOUNCEMENT && l ? w.oU.CREATE_ANNOUNCEMENT_POST : n;
        (0, e8.bf)(nB.kx.EMOJI, i, t.id, { showSelectedEmojiPackId: e });
    };
    handleOpenAppLauncher = (e) => {
        let { applicationId: t } = e;
        return j.R(N.s4.TEXT, this.props.chatInputType, { applicationId: t }, this.props.channel.id);
    };
    handleChatInteract = () => {
        this.dispatchGroupRef.current?.bumpDispatchPriority();
    };
    renderMessageBanner = (e) => {
        let {
            channel: t,
            showQuarantinedUserBanner: n,
            guild: i,
            communicationDisabledUntil: s,
            showAutomodUserProfileChatBlocker: a,
        } = e;
        return t.isMediaThread()
            ? (0, l.jsx)(tk, {})
            : this.props.restrictedPreview && t.type === eH.rbe.DM
              ? (0, l.jsx)(nH, { channel: t })
              : t.type === eH.rbe.DM && n
                ? (0, l.jsx)(nl, {})
                : t.isModeratorReportChannel() && t.isArchivedThread()
                  ? (0, l.jsx)(nc, { channelId: t.id })
                  : null != s && (0, tm.n)(s) && null != i && !ng.A.can(eH.xBc.ADMINISTRATOR, i)
                    ? (0, l.jsx)(t_, { guild: i, disabledUntil: s })
                    : a
                      ? (0, l.jsx)(th, { guild: i })
                      : this.props.isOverlayTextEntryDisabled
                        ? (0, l.jsx)(tq, {})
                        : null;
    };
    render() {
        let e,
            {
                channel: t,
                guild: n,
                keyboardModeEnabled: i,
                hasModalOpen: s,
                pendingReply: r,
                chatInputType: o,
                placeholder: c,
                accessibilityLabel: u,
                showQuarantinedUserBanner: h,
                filterAfterTimestamp: m,
                communicationDisabledUntil: g,
                shakeIntensity: f,
                poggermodeEnabled: C,
                isSelectedResourceChannel: E,
                showAutomodUserProfileChatBlocker: x,
                scheduledMessageDraft: I,
                messagesTypingGradient: S,
                showLinkedLobbyApplicationLoadingIndicator: b,
                announcementComposerEnabled: _,
            } = this.props,
            { textAreaFocused: v, textAreaHighlighted: j } = this.state,
            T = o === w.oU.SIDEBAR;
        e =
            T && t.type === eH.rbe.GUILD_VOICE
                ? eV.t.pnnyFZ
                : T && t.type === eH.rbe.GUILD_STAGE_VOICE
                  ? eV.t.YInSkq
                  : d.k.THREADS.has(t.type)
                    ? eV.t["OkzL+Q"]
                    : eV.t.UbNmGc;
        let N = (0, l.jsx)("div", { className: nz.li, children: (0, l.jsx)(nR, {}) }),
            M = (0, l.jsx)("div", {
                className: nz.li,
                children: (0, l.jsx)(nu.A, {
                    childRef: this.containerDomRef,
                    tutorialId: "writing-messages",
                    position: "left",
                    offsetX: 75,
                    disabled: null == n,
                    children: (0, l.jsx)(nZ, {
                        ref: this.refToChannelTextAreaFormComponent,
                        refInstance: this.containerDomRef,
                        focused: v,
                        highlighted: j,
                        channel: t,
                        guild: n,
                        keyboardModeEnabled: i,
                        onFocus: this.handleInputFocus,
                        onBlur: this.handleInputBlur,
                        onKeyDown: this.handleInputKeyDown,
                        hasModalOpen: s,
                        pendingReply: r,
                        chatInputType: o,
                        placeholder: c,
                        accessibilityLabel: u,
                        shakeIntensity: f,
                        poggermodeEnabled: C,
                        scheduledMessageDraft: I,
                        announcementComposerEnabled: _,
                    }),
                }),
            }),
            R = b ? N : M,
            D = (0, n_.m1)(t, nf.default, np.A);
        return (0, l.jsx)(
            y.A,
            {
                page: (0, nE.DJ)(this.props.channel),
                children: (0, l.jsx)(tT.di, {
                    children: (0, l.jsx)(tj.X, {
                        children: (0, l.jsxs)(nx.Ah, {
                            ref: this.dispatchGroupRef,
                            children: [
                                (0, l.jsx)(nx.EG, { event: eH.jej.TEXTAREA_FOCUS, handler: this.handleInputFocus }),
                                (0, l.jsx)(nx.EG, { event: eH.jej.TEXTAREA_BLUR, handler: this.handleInputBlur }),
                                (0, l.jsx)(nx.EG, {
                                    event: eH.jej.OPEN_EXPRESSION_PICKER,
                                    handler: this.handleOpenExpressionPicker,
                                }),
                                (0, l.jsx)(nx.EG, {
                                    event: eH.jej.OPEN_APP_LAUNCHER,
                                    handler: this.handleOpenAppLauncher,
                                }),
                                (0, l.jsxs)(n$, {
                                    isSidebar: T,
                                    className: nz.q2,
                                    "aria-label": eV.intl.formatToPlainString(e, { channelName: D }),
                                    onMouseDown: this.handleChatInteract,
                                    onKeyDown: this.handleKeyDown,
                                    onFocus: this.handleChatInteract,
                                    style: this.props.guildOfficialMessageStyle,
                                    children: [
                                        (0, l.jsx)(nN.A, { channel: t, guild: n, narrow: T }),
                                        (0, l.jsxs)(p.F, {
                                            component: (0, l.jsx)(A.A, {
                                                children: (0, l.jsx)(p.H, {
                                                    children: eV.intl.format(eV.t.eTzKkx, { channelName: D }),
                                                }),
                                            }),
                                            children: [
                                                (0, l.jsxs)(e5.h1, {
                                                    channelId: t.id,
                                                    children: [
                                                        (0, l.jsx)(nT.A.Provider, {
                                                            value: this.openEmojiPacks,
                                                            children: (0, l.jsx)(tN.Qc.Provider, {
                                                                value: `chat:${t.id}`,
                                                                children: (0, l.jsx)(tB.A, {
                                                                    channel: t,
                                                                    forceCozy: E,
                                                                    filterAfterTimestamp: m,
                                                                    showingQuarantineBanner: h,
                                                                    typingGradient: S,
                                                                    hideSummaries: o === w.oU.OVERLAY,
                                                                }),
                                                            }),
                                                        }),
                                                        E
                                                            ? null
                                                            : (this.renderMessageBanner({
                                                                  channel: t,
                                                                  showQuarantinedUserBanner: h,
                                                                  guild: n,
                                                                  communicationDisabledUntil: g,
                                                                  showAutomodUserProfileChatBlocker: x,
                                                              }) ??
                                                              (0, l.jsxs)("form", {
                                                                  ref: this.inputFormRef,
                                                                  onSubmit: nW,
                                                                  className: a()(nz.Zd, { [nz.Mf]: !b }),
                                                                  children: [
                                                                      C && (0, l.jsx)(t5, { channelId: t.id }),
                                                                      t.isPrivate()
                                                                          ? (0, l.jsx)(nk.A, {
                                                                                channel: t,
                                                                                children: R,
                                                                            })
                                                                          : (0, l.jsx)(nL.A, {
                                                                                channel: t,
                                                                                children: R,
                                                                            }),
                                                                      (0, l.jsx)(nY, { channel: t }),
                                                                  ],
                                                              })),
                                                    ],
                                                }),
                                                (0, l.jsx)(tT.lr, {}),
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    }),
                }),
            },
            `messages-${t.id}`,
        );
    }
}
function nY(e) {
    let { channel: t } = e,
        { conversationFocus: n } = (0, e5.D7)();
    return null != n ? null : (0, l.jsx)(S.Ay, { channel: t, isInTextChannel: !0 });
}
let nQ = i.memo(function (e) {
    var t, n;
    let i,
        s,
        { channel: a, guild: r, chatInputType: o, filterAfterTimestamp: c } = e,
        { placeholder: d, accessibilityLabel: u } = (0, nv.A)({ channel: a }),
        m = (0, tV.A)(),
        g = nt(nf.default.getCurrentUser(), a),
        [p] = (0, tg.c)(r?.id),
        A = (0, e9.uZ)(r?.id),
        C = (0, h.bG)([nf.default], () => nf.default.getCurrentUser()),
        E = (0, h.bG)([ts.Ay], () => null != C && (ts.Ay.getMember(r?.id ?? "", C?.id)?.isPending ?? !1)),
        x = (0, h.bG)([tZ.A], () => tZ.A.isEnabled()),
        I =
            ((t = a.id),
            (i = (0, t7.A)(t8.uD.CHAT_INPUT)),
            (s = (0, h.bG)([tZ.A], () => tZ.A.isEnabled({ shakeLocation: t8.uD.CHAT_INPUT }))),
            (0, h.bG)([tY.A, tJ.Ay, ti.default], () =>
                s && tY.A.isTyping(t, ti.default.getId())
                    ? tJ.Ay.getUserComboShakeIntensity(ti.default.getId(), t, i)
                    : 0,
            )),
        y = (0, tv.A)(a.id),
        b = ((n = a.id), (0, h.bG)([ex.A], () => ex.A.getScheduledMessage(n))),
        v = (0, h.bG)([tJ.Ay, ti.default], () => tJ.Ay.getUserCombo(ti.default.getId(), a.id)),
        j = (0, S.rj)(a),
        T = null != (0, e7.QG)(a.id),
        N = (0, S.aW)(a),
        M = (0, e6.L)(a.id),
        R = j.length > 0 || T || a.rateLimitPerUser > 0 || null != v || null != N || M,
        { showLinkedLobbyApplicationLoadingIndicator: D } = (0, nb.A)(a.linkedLobby),
        k = e4.useConfig({ location: "ChannelChat" }).announcementComposer,
        L = (0, tK.A)((0, tG.GP)(r, "ChannelChat") ? (r?.officialMessageColor ?? nK.aj) : null),
        P = (0, tU.U)();
    return (0, l.jsx)(nD.j.Provider, {
        value: a.id,
        children: (0, l.jsx)(nX, {
            channel: a,
            restrictedPreview: P,
            guildOfficialMessageStyle: L,
            isEditing: null != (0, h.bG)([nm.A], () => nm.A.getEditingMessageId(a.id)),
            hasModalOpen: (0, f.re)(f.DX),
            guild: r,
            keyboardModeEnabled: (0, h.bG)([_.Ay], () => _.Ay.keyboardModeEnabled),
            pendingReply: (0, h.bG)([ns.A], () => ns.A.getPendingReply(a.id)),
            chatInputType: o,
            isOverlayTextEntryDisabled: m,
            placeholder: d,
            accessibilityLabel: u,
            filterAfterTimestamp: c,
            showQuarantinedUserBanner: g,
            communicationDisabledUntil: p,
            shakeIntensity: I,
            poggermodeEnabled: x,
            isSelectedResourceChannel: y,
            showAutomodUserProfileChatBlocker: A && !E,
            scheduledMessageDraft: b,
            messagesTypingGradient: R,
            showLinkedLobbyApplicationLoadingIndicator: D,
            announcementComposerEnabled: k,
        }),
    });
});
