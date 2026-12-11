n.d(t, { A: () => G });
var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(837381),
    o = n(855986),
    u = n(516521),
    c = n(623646),
    d = n(811024),
    h = n(933958),
    f = n(969151),
    m = n(765178),
    p = n(146587),
    g = n(927659),
    x = n(579940),
    S = n(915089),
    E = n(462446),
    y = n(750506),
    A = n(513609),
    C = n(71393),
    I = n(597184),
    b = n(105330),
    v = n(265431),
    N = n(151596),
    k = n(861382),
    T = n(355622),
    j = n(339200),
    _ = n(696451),
    R = n(576705),
    O = n(351906),
    P = n(287809),
    w = n(31498),
    L = n(116903),
    D = n(741918),
    M = n(267102),
    U = n(652215),
    V = n(307731);
let F = new Map([["thread", new Set(["name"])]]);
var W = n(5867),
    B = n(940169);
function G(e) {
    var t, n, r, G;
    let K,
        H,
        { ref: z, ...q } = e,
        { channel: Q, type: $, editorHeight: Z, onVisibilityChange: X, editorScrollerRef: Y, barsHeight: J } = q,
        ee = (0, S.GV)(),
        et = (0, o.bG)([C.A], () => C.A.getGuild(Q.guild_id) ?? null, [Q.guild_id]),
        en = i.useRef(null),
        [el, ei, er] = (function (e, t, n) {
            let { channel: l, type: r } = e,
                [s, a] = i.useState(() => (0, w.Ur)()),
                u = (0, v.A)(),
                c = (0, o.bG)([_.Ay, P.default], () => {
                    let e = P.default.getCurrentUser();
                    return (null != l.guild_id && null != e ? _.Ay.getMember(l.guild_id, e.id)?.isPending : null) ?? !1;
                }),
                { canMentionEveryone: d, hidePersonalInformation: h } = (0, o.cf)(
                    [R.A, O.A],
                    () => ({
                        canMentionEveryone:
                            l.isPrivate() || c || r === T.oU.RULES_INPUT || R.A.can(U.xBc.MENTION_EVERYONE, l),
                        hidePersonalInformation: O.A.hidePersonalInformation,
                    }),
                    [l, r, c],
                ),
                { activeCommand: f, activeCommandOption: m } = (0, o.cf)([k.A], () => ({
                    activeCommand: k.A.getActiveCommand(l.id),
                    activeCommandOption: k.A.getActiveOption(l.id),
                })),
                p = i.useMemo(
                    () =>
                        f?.untranslatedName != null &&
                        m?.name != null &&
                        (F.get(f.untranslatedName)?.has(m.name) ?? !1),
                    [f?.untranslatedName, m?.name],
                ),
                g = (function (e) {
                    let { navId: t, scrollerRef: n, state: l, onFocus: r } = e,
                        { renderWindow: s } = i.useContext(M.Ay);
                    function a(e, t, i) {
                        if ((n.current?.scrollToTop(), e && null != l.query)) {
                            let e = l.query.typeInfo.focusMode,
                                n =
                                    e !== I.e.MANUAL &&
                                    (e !== I.e.AUTO_WHEN_FILTERED || 0 !== l.query.queryText.length);
                            l.isVisible && (!0 !== t || !1 !== n) && !0 !== i
                                ? (u.setFocus("0"), r?.(0))
                                : (u.setFocus(null), r?.(null));
                        }
                    }
                    function o(e) {
                        if ((n.current?.scrollToBottom(), e && null != l.query && l.query.resultCount > 0)) {
                            let e = l.query.resultCount - 1;
                            (u.setFocus(e.toString()), r?.(e));
                        }
                    }
                    let u = (0, L.Ay)({
                            id: t,
                            isEnabled: l.isVisible,
                            orientation: D.Gl.VERTICAL,
                            useVirtualFocus: !0,
                            setFocus: function (e, t) {
                                let l = s.document.querySelector(e);
                                (null != l && n.current?.scrollIntoViewNode({ node: l }), r?.(+t));
                            },
                            onNavigateNextAtEnd: () => a(!0),
                            onNavigatePreviousAtStart: () => o(!0),
                            scrollToStart: () => (a(!1, !1), Promise.resolve()),
                            scrollToEnd: () => (o(!1), Promise.resolve()),
                        }),
                        c = i.useRef(a);
                    return (
                        i.useEffect(() => {
                            c.current = a;
                        }),
                        i.useEffect(() => {
                            c.current(!0, !0, l.isInitialAfterError);
                        }, [l.query?.type, l.query?.queryText, l.query?.isLoading, l.isVisible, l.isInitialAfterError]),
                        u
                    );
                })({ navId: "channel-autocomplete", scrollerRef: n, state: s, onFocus: (e) => A.setSelectedIndex(e) }),
                x = e.editorRef.current?.getCurrentWord(),
                S = e.editorRef.current?.getSlateEditor(),
                E = null;
            null != S && (E = j.VW.getSelectedParentOfType(S, w.mk)?.[0] ?? null);
            let y = {
                    ...e,
                    navigator: g,
                    activeCommand: f,
                    activeCommandOption: m,
                    activeInlineAutocompleteInput: E,
                    canMentionUsers: r.users?.allowMentioning ?? !1,
                    canMentionEveryone: d,
                    hidePersonalInformation: h,
                    hideMentionDescription: r === T.oU.RULES_INPUT,
                    emojiIntention:
                        r === T.oU.RULES_INPUT
                            ? V.EmojiIntention.COMMUNITY_CONTENT
                            : p
                              ? V.EmojiIntention.NO_CUSTOM_EMOJI
                              : V.EmojiIntention.CHAT,
                    currentWord: x?.word ?? "",
                    currentWordIsAtStart: x?.isAtStart === !0,
                    optionText:
                        null != m
                            ? (0, N.AA)({ [m.name]: e.editorRef.current?.getCurrentCommandOptionValue() ?? [] }, m.name)
                            : "",
                },
                [A] = i.useState(() => new w.Ay(y));
            return (
                i.useEffect(() => {
                    A.updateProps(y);
                }),
                i.useImperativeHandle(t, () => A, [A]),
                i.useEffect(() => () => A.unmount(), [A]),
                i.useEffect(() => {
                    function e(e) {
                        return a(e);
                    }
                    return (
                        A.on("change", e),
                        A.on("update", u),
                        () => {
                            (A.off("change", e), A.off("update", u));
                        }
                    );
                }, [u, A]),
                i.useEffect(() => {
                    let e = s.query?.typeInfo.stores;
                    if (null != e) {
                        function t() {
                            return A.queryResults();
                        }
                        for (let n of e) n.addChangeListener(t);
                        return () => {
                            for (let n of e) n.removeChangeListener(t);
                        };
                    }
                }, [A, s.query?.typeInfo]),
                [s, A, g]
            );
        })({ ...q, guild: et }, z, en),
        es = $.autocomplete?.forceChatLayer ? A.Ay : y.Ay,
        ea = i.useMemo(() => {
            if (!el.isVisible || el.query?.type !== I.DB.MENTIONS) return null;
            let e = el.query.results.users;
            return (
                e?.map((e) => {
                    let { user: t } = e;
                    return t.id;
                }) ?? []
            );
        }, [el.isVisible, el.query]);
    ((t = Q.guild_id),
        (K = (0, E.A)(t)),
        i.useEffect(() => {
            null == ea ? K.cancel() : K(ea);
        }, [ea, K]));
    let eo = q.focused && null == q.expressionPickerView && el.query?.type === I.DB.MENTIONS ? el.query : null;
    ((n = null != eo),
        (r = null == eo || eo.isLoading ? null : eo.queryText),
        (G = eo?.resultCount ?? 0),
        (H = i.useRef(null)),
        i.useEffect(() => {
            if (!n) {
                H.current = null;
                return;
            }
            if (null == r) return;
            let e = H.current,
                t = e?.query === r;
            if (t && (e.resultCount === G || e.wasCorrected)) return;
            let l = setTimeout(
                () => {
                    ((H.current = { query: r, resultCount: G, wasCorrected: t }),
                        m.O.announce(p.intl.formatToPlainString(p.t.VRczbQ, { count: G }), "polite"));
                },
                0 === G ? 1500 : 500,
            );
            return () => clearTimeout(l);
        }, [n, r, G]));
    let eu = (0, g.aI)(el.selectedIndex);
    (0, x.gf)(ee, el.isVisible, eu);
    let ec = (0, b.l)({ editorHeight: Z, type: $, state: el }),
        ed = (0, o.bG)(
            [h.Ay],
            () => {
                let e = h.Ay.getSelfEmbeddedActivityForChannel(Q.id),
                    t = h.Ay.getActivityPanelMode();
                return (0, d.AX)(Q) && null != e && (0, f.H)(e.location) === Q.id && t === W.Gd.PANEL;
            },
            [Q],
        ),
        eh = i.useMemo(
            () =>
                ec?.top == null && ec?.left == null && ec?.bottom == null && ec?.right == null
                    ? ""
                    : String(Date.now()),
            [ec?.top, ec?.left, ec?.bottom, ec?.right],
        );
    if (
        (i.useEffect(() => {
            X(el.isVisible);
        }, [X, el.isVisible]),
        !el.isVisible || null == el.query || void 0 === ec)
    )
        return null;
    let ef =
        el.query.typeInfo.renderResults({
            results: el.query.results,
            selectedIndex: el.selectedIndex,
            channel: Q,
            guild: et,
            query: el.query.queryText,
            options: el.query.options,
            onHover: (e) => ei.onResultHover(e),
            onClick: (e) => ei.onResultClick(e),
        }) ?? null;
    if (null == ef) return null;
    let em = { [B.pK]: null == ec, [B.YB]: null != ec, [B.sQ]: null == ec && "bottom" === q.position, [B.mO]: ed },
        ep = 490;
    null != ec && (ep = $.autocomplete?.small ? 200 : el.query?.type === I.DB.EMOJIS_AND_STICKERS ? 490 : 245);
    let eg = Math.max(Z, Y?.current?.clientHeight ?? 0),
        ex = Math.min(0.5 * window.innerHeight, eg);
    ep = Math.min(window.innerHeight - 120 - ex - (J ?? 0), ep);
    let eS = (0, l.jsx)(g.Ay, {
        id: ee,
        className: s()(B.nx, em),
        innerClassName: B.Fv,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, l.jsx)(a.hD, {
            navigator: er,
            children: (0, l.jsx)(a.PR, {
                children: (e) => {
                    let { ref: t, ...n } = e;
                    return (0, l.jsx)(u.Ch, {
                        id: ee,
                        ref: (e) => {
                            ((t.current = e?.getScrollerNode() ?? null), (en.current = e));
                        },
                        orientation: "vertical",
                        overflow: "auto",
                        ...n,
                        className: B.XG,
                        style: { maxHeight: ep },
                        role: "listbox",
                        "aria-labelledby": (0, g.Sz)(ee),
                        children: ef,
                    });
                },
            }),
        }),
    });
    return null != ec
        ? (0, l.jsx)(es, {
              children: (0, l.jsx)(c.Q, {
                  targetRef: q.targetRef,
                  overrideTargetRect: ec,
                  positionKey: eh,
                  position: q.position ?? "top",
                  align: "left",
                  spacing: 8,
                  autoInvert: !0,
                  nudgeAlignIntoViewport: !0,
                  children: () => eS,
              }),
          })
        : eS;
}
