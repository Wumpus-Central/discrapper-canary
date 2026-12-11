var i = n(477900),
    s = n(582128),
    l = n(323889),
    a = n(855986),
    r = n(858899),
    o = n(477782),
    u = n(165862),
    c = n(743368),
    d = n(173936),
    E = n(577473),
    _ = n(265872),
    f = n(442433),
    C = n(181658),
    g = n(438457),
    p = n(144779),
    m = n(976860),
    A = n(246356),
    T = n(957565),
    h = n(449010),
    I = n(122760),
    v = n(506988),
    S = n(859799),
    N = n(590202),
    x = n(971649),
    R = n(651892),
    w = n(710969),
    M = n(792620),
    L = n(814793),
    P = n(201805),
    q = n(321538),
    b = n(577090),
    y = n(652215),
    O = n(818348),
    j = n(146587);
function D(t) {
    let e = (0, a.bG)([I.A], () => I.A.getQuestPreviewOverride(v.uF.QUEST_BAR_V2), []),
        n = (0, a.bG)([I.A], () => I.A.getQuestPreviewOverride(v.uF.ACTIVITY_PANEL), []),
        _ = (0, a.bG)([I.A], () => I.A.getQuestPreviewOverride(v.uF.QUEST_LIVE_STREAM), []),
        A = (0, a.bG)([I.A], () => I.A.getQuestPreviewOverride(v.uF.MEMBERS_LIST), []),
        D = (0, w.vy)(t.questContent),
        U = [v.uF.QUEST_BAR_V2, v.uF.QUEST_BAR].includes(t.questContent),
        k = (0, x.wW)(),
        G = (0, R.wr)(t.quest),
        V = !0 === t.showShareLink && (0, L.E0)(t.quest.config),
        {
            handleComplete: F,
            handleProgress: H,
            handleResetDismissibilityClick: Q,
            handleResetStatusClick: B,
            handleOverridePreviewClick: Z,
        } = (0, S.j$)(t.quest.id),
        K = (0, S.do)({
            quest: t.quest,
            content: t.questContent,
            position: t.questContentPosition,
            ctaContent: N.Cy.CONTEXT_MENU_OPEN_GAME_LINK,
            sourceQuestContent: t.sourceQuestContent,
        }),
        W = (0, P.Lk)({
            isShareable: V,
            questId: t.quest.id,
            trackingCtx: s.useMemo(
                () => ({
                    content: t.questContent,
                    position: t.questContentPosition,
                    ctaContent: N.Cy.CONTEXT_MENU_COPY_LINK,
                    sourceQuestContent: t.sourceQuestContent,
                }),
                [t.questContent, t.questContentPosition, t.sourceQuestContent],
            ),
        });
    function X(t) {
        return (0, r.P0)({ text: new C.A(t, t.status).message, variant: "critical" });
    }
    function J() {
        return (0, h.CV)(t.quest.id).catch(X);
    }
    let Y = (0, S.Ns)(t.quest),
        z = s.useMemo(
            () =>
                (0, i.jsx)(o.sL, {
                    id: "delivery",
                    label: j.intl.string(j.t.UW1Eqt),
                    checked: e?.id === t.quest.id,
                    action: () => Z(v.uF.QUEST_BAR_V2),
                }),
            [Z, t.quest.id, e?.id],
        ),
        $ = s.useMemo(
            () =>
                (0, i.jsx)(o.sL, {
                    id: "activity-panel",
                    label: j.intl.string(j.t.WkhwPC),
                    checked: n?.id === t.quest.id,
                    action: () => Z(v.uF.ACTIVITY_PANEL),
                }),
            [Z, t.quest.id, n?.id],
        ),
        tt = s.useMemo(
            () =>
                (0, i.jsx)(o.sL, {
                    id: "channel-call-header",
                    label: j.intl.string(j.t.bg0AOx),
                    checked: _?.id === t.quest.id,
                    action: () => Z(v.uF.QUEST_LIVE_STREAM),
                }),
            [Z, t.quest.id, _?.id],
        ),
        te = s.useMemo(
            () =>
                (0, i.jsx)(o.sL, {
                    id: "members-list",
                    label: j.intl.string(j.t.smWHul),
                    checked: A?.id === t.quest.id,
                    action: () => Z(v.uF.MEMBERS_LIST),
                }),
            [Z, t.quest.id, A?.id],
        ),
        tn = s.useCallback(() => {
            (0, m.pX)(y.BVt.QUEST_PREVIEW_TOOL_2(t.quest.id));
        }, [t.quest.id]),
        ti = t.shouldShowDisclosure && t.quest.id !== b.Fw;
    return (0, i.jsxs)(u.W, {
        "data-menu-migrated": !0,
        variant: "fixed",
        onSelect: function () {
            null != t.onSelect ? t.onSelect() : (0, f.Z_)();
        },
        navId: "quests-entry",
        "aria-label": j.intl.string(j.t.ogxXGq),
        onClose: t?.onClose ?? O.tE,
        children: [
            (0, i.jsxs)(
                o.rX,
                {
                    children: [
                        (0, i.jsx)(o.Dr, {
                            id: "play-game",
                            label: G,
                            action: K,
                            icon: c.LinkExternalMediumIcon,
                            leadingAccessory: { type: "icon", icon: c.LinkExternalMediumIcon },
                        }),
                        V &&
                            (0, i.jsx)(o.Dr, {
                                id: "share-link",
                                label: j.intl.string(j.t.RDE0Sc),
                                action: W,
                                icon: d.LinkIcon,
                                leadingAccessory: { type: "icon", icon: d.LinkIcon },
                            }),
                        Y && z,
                        Y && $,
                        Y && tt,
                        Y && te,
                    ],
                },
                "major-actions",
            ),
            (0, i.jsxs)(
                o.rX,
                {
                    children: [
                        !t.hideLearnMore &&
                            (0, i.jsx)(o.Dr, {
                                id: "learn-more",
                                label: j.intl.string(j.t["Ws2Bl+"]),
                                action: function () {
                                    ((0, g.r)({
                                        type: p.F.CLICK_INTERNAL,
                                        adCreativeType: l.p.QUEST,
                                        adCreativeId: t.quest.id,
                                        questContentCTA: N.Cy.CONTEXT_MENU_LEARN_MORE,
                                        surfaceId: t.questContent,
                                        sourceQuestContent: t.sourceQuestContent,
                                        impressionId: k(),
                                        questContentPosition: t.questContentPosition,
                                    }),
                                        (0, q.mA)({ fromContent: t.questContent, questId: t.quest.id }));
                                },
                                icon: E.QuestsIcon,
                                leadingAccessory: { type: "icon", icon: E.QuestsIcon },
                            }),
                        ti &&
                            (0, i.jsx)(o.Dr, {
                                id: "display-disclosure",
                                label: j.intl.string(j.t.GcsZKJ),
                                action: function () {
                                    (0, q.Zc)(
                                        { type: l.p.QUEST, quest: t.quest },
                                        {
                                            content: t.questContent,
                                            position: t.questContentPosition,
                                            ctaContent: N.Cy.CONTEXT_MENU_OPEN_DISCLOSURE,
                                            impressionId: k(),
                                            sourceQuestContent: t.sourceQuestContent,
                                        },
                                        t.returnRef,
                                    );
                                },
                            }),
                        D &&
                            (0, i.jsx)(o.Dr, {
                                id: "hide-entrypoint",
                                label: j.intl.string(j.t.NN79E9),
                                action: function () {
                                    ((0, g.r)({
                                        type: p.F.CLICK_INTERNAL,
                                        adCreativeType: l.p.QUEST,
                                        adCreativeId: t.quest.id,
                                        questContentCTA: N.Cy.CONTEXT_MENU_HIDE_CONTENT,
                                        surfaceId: t.questContent,
                                        sourceQuestContent: t.sourceQuestContent,
                                        impressionId: k(),
                                        questContentPosition: t.questContentPosition,
                                    }),
                                        (0, w.vy)(t.questContent) &&
                                            ((0, h.g5)(t.quest.id, t.questContent), U && (0, q.z6)(t.quest)));
                                },
                                subtext: j.intl.string(j.t.RK9gxo),
                            }),
                    ],
                },
                "minor-actions",
            ),
            t.quest.preview &&
                (0, i.jsxs)(
                    o.rX,
                    {
                        label: j.intl.string(j.t["Ape+mm"]),
                        children: [
                            (0, i.jsx)(o.Dr, { id: "dismiss", label: j.intl.string(j.t.JF6W66), action: Q }),
                            (0, i.jsx)(o.Dr, {
                                id: "enrollment",
                                label: j.intl.string(j.t.taqkwK),
                                action: function () {
                                    (B(), J());
                                },
                            }),
                            (0, i.jsx)(o.Dr, {
                                id: "progress",
                                label: j.intl.string(j.t.cKSLr4),
                                action: function () {
                                    H(0.9 * Math.random() + 0.03);
                                },
                            }),
                            (0, i.jsx)(o.Dr, { id: "complete", label: j.intl.string(j.t.jQEfRT), action: F }),
                            (0, M.g5)(t.quest) &&
                                (0, i.jsxs)(o.Dr, {
                                    id: "console",
                                    label: j.intl.string(j.t.YNxR98),
                                    children: [
                                        (0, i.jsx)(o.Dr, {
                                            disabled: !0,
                                            id: "status",
                                            label: j.intl.string((0, M.YL)(t.quest) ? j.t["+cobPu"] : j.t["pSn/VW"]),
                                        }),
                                        (0, i.jsx)(o.Dr, {
                                            id: "start",
                                            label: j.intl.string(j.t["vbpZ+M"]),
                                            action: function () {
                                                return (0, h.vD)(t.quest.id, !0).catch(X);
                                            },
                                        }),
                                        (0, i.jsx)(o.Dr, { id: "stop", label: j.intl.string(j.t.fhamSZ), action: J }),
                                    ],
                                }),
                            (0, i.jsx)(o.Dr, {
                                id: "copy-quest-id",
                                label: j.intl.string(j.t.oisrFi),
                                action: () => {
                                    (0, T.C)(t.quest.id);
                                },
                            }),
                            (0, i.jsx)(o.Dr, { id: "preview", label: j.intl.string(j.t.tx5Ax5), action: tn }),
                        ],
                    },
                    "preview-controls",
                ),
        ],
    });
}
n.d(
    e,
    {},
    {
        C: function (t) {
            let {
                    children: e,
                    onOpen: n,
                    onClose: a,
                    preventIdle: r,
                    quest: o,
                    questContent: u,
                    questContentPosition: c,
                    sourceQuestContent: d,
                    ...E
                } = t,
                f = (0, x.wW)(),
                C = s.useRef(null),
                m = s.useCallback(() => {
                    ((0, g.r)({
                        type: p.F.CLICK_INTERNAL,
                        adCreativeType: l.p.QUEST,
                        adCreativeId: o.id,
                        questContentCTA: N.Cy.OPEN_CONTEXT_MENU,
                        surfaceId: u,
                        sourceQuestContent: d,
                        impressionId: f(),
                        questContentPosition: c,
                    }),
                        null != n && n());
                }, [n, o.id, u, c, d, f]);
            return (0, i.jsx)(_.Y, {
                targetElementRef: C,
                onRequestOpen: m,
                onRequestClose: a,
                renderPopout: (t) => {
                    let { closePopout: e } = t;
                    return r
                        ? (0, i.jsx)(A.A, {
                              children: (0, i.jsx)(D, {
                                  ...E,
                                  quest: o,
                                  questContent: u,
                                  questContentPosition: c,
                                  onClose: e,
                                  sourceQuestContent: d,
                              }),
                          })
                        : (0, i.jsx)(D, {
                              ...E,
                              quest: o,
                              questContent: u,
                              questContentPosition: c,
                              onClose: e,
                              sourceQuestContent: d,
                          });
                },
                animation: _.Y.Animation.NONE,
                children: (t) => (0, i.jsx)("div", { ref: C, children: e(t) }),
            });
        },
    },
);
