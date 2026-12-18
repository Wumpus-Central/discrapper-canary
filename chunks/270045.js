var i = n(477900),
    s = n(582128),
    o = n(323889),
    l = n(855986),
    u = n(858899),
    r = n(477782),
    a = n(165862),
    c = n(743368),
    d = n(173936),
    E = n(577473),
    _ = n(265872),
    C = n(442433),
    p = n(181658),
    f = n(438457),
    g = n(144779),
    A = n(976860),
    m = n(246356),
    T = n(957565),
    I = n(449010),
    h = n(122760),
    v = n(506988),
    S = n(859799),
    N = n(590202),
    q = n(971649),
    M = n(651892),
    R = n(710969),
    x = n(792620),
    b = n(814793),
    w = n(201805),
    P = n(321538),
    L = n(577090),
    O = n(652215),
    D = n(818348),
    j = n(146587);
function y(e) {
    let t = (0, l.bG)([h.A], () => h.A.getQuestPreviewOverride(v.uF.QUEST_BAR_V2), []),
        n = (0, l.bG)([h.A], () => h.A.getQuestPreviewOverride(v.uF.ACTIVITY_PANEL), []),
        _ = (0, l.bG)([h.A], () => h.A.getQuestPreviewOverride(v.uF.QUEST_LIVE_STREAM), []),
        m = (0, l.bG)([h.A], () => h.A.getQuestPreviewOverride(v.uF.MEMBERS_LIST), []),
        y = (0, R.vy)(e.questContent),
        k = [v.uF.QUEST_BAR_V2, v.uF.QUEST_BAR].includes(e.questContent),
        U = (0, q.wW)(),
        F = (0, M.wr)(e.quest),
        G = !0 === e.showShareLink && (0, b.E0)(e.quest.config),
        {
            handleComplete: Q,
            handleProgress: V,
            handleResetDismissibilityClick: H,
            handleResetStatusClick: B,
            handleOverridePreviewClick: K,
        } = (0, S.j$)(e.quest.id),
        Z = (0, S.do)({
            quest: e.quest,
            content: e.questContent,
            position: e.questContentPosition,
            ctaContent: N.Cy.CONTEXT_MENU_OPEN_GAME_LINK,
            sourceQuestContent: e.sourceQuestContent,
        }),
        W = (0, w.Lk)({
            isShareable: G,
            questId: e.quest.id,
            trackingCtx: s.useMemo(
                () => ({
                    content: e.questContent,
                    position: e.questContentPosition,
                    ctaContent: N.Cy.CONTEXT_MENU_COPY_LINK,
                    sourceQuestContent: e.sourceQuestContent,
                }),
                [e.questContent, e.questContentPosition, e.sourceQuestContent],
            ),
        });
    function X(e) {
        return (0, u.P0)({ text: new p.A(e, e.status).message, variant: "critical" });
    }
    function Y() {
        return (0, I.CV)(e.quest.id).catch(X);
    }
    let J = (0, S.Ns)(e.quest),
        z = s.useMemo(
            () =>
                (0, i.jsx)(r.sL, {
                    id: "delivery",
                    label: j.intl.string(j.t.UW1Eqt),
                    checked: t?.id === e.quest.id,
                    action: () => K(v.uF.QUEST_BAR_V2),
                }),
            [K, e.quest.id, t?.id],
        ),
        $ = s.useMemo(
            () =>
                (0, i.jsx)(r.sL, {
                    id: "activity-panel",
                    label: j.intl.string(j.t.WkhwPC),
                    checked: n?.id === e.quest.id,
                    action: () => K(v.uF.ACTIVITY_PANEL),
                }),
            [K, e.quest.id, n?.id],
        ),
        ee = s.useMemo(
            () =>
                (0, i.jsx)(r.sL, {
                    id: "channel-call-header",
                    label: j.intl.string(j.t.bg0AOx),
                    checked: _?.id === e.quest.id,
                    action: () => K(v.uF.QUEST_LIVE_STREAM),
                }),
            [K, e.quest.id, _?.id],
        ),
        et = s.useMemo(
            () =>
                (0, i.jsx)(r.sL, {
                    id: "members-list",
                    label: j.intl.string(j.t.smWHul),
                    checked: m?.id === e.quest.id,
                    action: () => K(v.uF.MEMBERS_LIST),
                }),
            [K, e.quest.id, m?.id],
        ),
        en = s.useCallback(() => {
            (0, A.pX)(O.BVt.QUEST_PREVIEW_TOOL_2(e.quest.id));
        }, [e.quest.id]),
        ei = e.shouldShowDisclosure && e.quest.id !== L.Fw;
    return (0, i.jsxs)(a.W, {
        "data-menu-migrated": !0,
        variant: "fixed",
        onSelect: function () {
            null != e.onSelect ? e.onSelect() : (0, C.Z_)();
        },
        navId: "quests-entry",
        "aria-label": j.intl.string(j.t.ogxXGq),
        onClose: e?.onClose ?? D.tE,
        children: [
            (0, i.jsxs)(
                r.rX,
                {
                    children: [
                        (0, i.jsx)(r.Dr, {
                            id: "play-game",
                            label: F,
                            action: Z,
                            icon: c.LinkExternalMediumIcon,
                            leadingAccessory: { type: "icon", icon: c.LinkExternalMediumIcon },
                        }),
                        G &&
                            (0, i.jsx)(r.Dr, {
                                id: "share-link",
                                label: j.intl.string(j.t.RDE0Sc),
                                action: W,
                                icon: d.LinkIcon,
                                leadingAccessory: { type: "icon", icon: d.LinkIcon },
                            }),
                        J && z,
                        J && $,
                        J && ee,
                        J && et,
                    ],
                },
                "major-actions",
            ),
            (0, i.jsxs)(
                r.rX,
                {
                    children: [
                        !e.hideLearnMore &&
                            (0, i.jsx)(r.Dr, {
                                id: "learn-more",
                                label: j.intl.string(j.t["Ws2Bl+"]),
                                action: function () {
                                    ((0, f.r)({
                                        type: g.F.CLICK_INTERNAL,
                                        adCreativeType: o.p.QUEST,
                                        adCreativeId: e.quest.id,
                                        questContentCTA: N.Cy.CONTEXT_MENU_LEARN_MORE,
                                        surfaceId: e.questContent,
                                        sourceQuestContent: e.sourceQuestContent,
                                        impressionId: U(),
                                        questContentPosition: e.questContentPosition,
                                    }),
                                        (0, P.mA)({ fromContent: e.questContent, questId: e.quest.id }));
                                },
                                icon: E.QuestsIcon,
                                leadingAccessory: { type: "icon", icon: E.QuestsIcon },
                            }),
                        ei &&
                            (0, i.jsx)(r.Dr, {
                                id: "display-disclosure",
                                label: j.intl.string(j.t.GcsZKJ),
                                action: function () {
                                    (0, P.Zc)(
                                        { type: o.p.QUEST, quest: e.quest },
                                        {
                                            content: e.questContent,
                                            position: e.questContentPosition,
                                            ctaContent: N.Cy.CONTEXT_MENU_OPEN_DISCLOSURE,
                                            impressionId: U(),
                                            sourceQuestContent: e.sourceQuestContent,
                                        },
                                        e.returnRef,
                                    );
                                },
                            }),
                        y &&
                            (0, i.jsx)(r.Dr, {
                                id: "hide-entrypoint",
                                label: j.intl.string(j.t.NN79E9),
                                action: function () {
                                    ((0, f.r)({
                                        type: g.F.CLICK_INTERNAL,
                                        adCreativeType: o.p.QUEST,
                                        adCreativeId: e.quest.id,
                                        questContentCTA: N.Cy.CONTEXT_MENU_HIDE_CONTENT,
                                        surfaceId: e.questContent,
                                        sourceQuestContent: e.sourceQuestContent,
                                        impressionId: U(),
                                        questContentPosition: e.questContentPosition,
                                    }),
                                        (0, R.vy)(e.questContent) &&
                                            ((0, I.g5)(e.quest.id, e.questContent), k && (0, P.z6)(e.quest)));
                                },
                                subtext: j.intl.string(j.t.RK9gxo),
                            }),
                    ],
                },
                "minor-actions",
            ),
            e.quest.preview &&
                (0, i.jsxs)(
                    r.rX,
                    {
                        label: j.intl.string(j.t["Ape+mm"]),
                        children: [
                            (0, i.jsx)(r.Dr, { id: "dismiss", label: j.intl.string(j.t.JF6W66), action: H }),
                            (0, i.jsx)(r.Dr, {
                                id: "enrollment",
                                label: j.intl.string(j.t.taqkwK),
                                action: function () {
                                    (B(), Y());
                                },
                            }),
                            (0, i.jsx)(r.Dr, {
                                id: "progress",
                                label: j.intl.string(j.t.cKSLr4),
                                action: function () {
                                    V(0.9 * Math.random() + 0.03);
                                },
                            }),
                            (0, i.jsx)(r.Dr, { id: "complete", label: j.intl.string(j.t.jQEfRT), action: Q }),
                            (0, x.g5)(e.quest) &&
                                (0, i.jsxs)(r.Dr, {
                                    id: "console",
                                    label: j.intl.string(j.t.YNxR98),
                                    children: [
                                        (0, i.jsx)(r.Dr, {
                                            disabled: !0,
                                            id: "status",
                                            label: j.intl.string((0, x.YL)(e.quest) ? j.t["+cobPu"] : j.t["pSn/VW"]),
                                        }),
                                        (0, i.jsx)(r.Dr, {
                                            id: "start",
                                            label: j.intl.string(j.t["vbpZ+M"]),
                                            action: function () {
                                                return (0, I.vD)(e.quest.id, !0).catch(X);
                                            },
                                        }),
                                        (0, i.jsx)(r.Dr, { id: "stop", label: j.intl.string(j.t.fhamSZ), action: Y }),
                                    ],
                                }),
                            (0, i.jsx)(r.Dr, {
                                id: "copy-quest-id",
                                label: j.intl.string(j.t.oisrFi),
                                action: () => {
                                    (0, T.C)(e.quest.id);
                                },
                            }),
                            (0, i.jsx)(r.Dr, { id: "preview", label: j.intl.string(j.t.tx5Ax5), action: en }),
                        ],
                    },
                    "preview-controls",
                ),
        ],
    });
}
n.d(
    t,
    {},
    {
        C: function (e) {
            let {
                    children: t,
                    onOpen: n,
                    onClose: l,
                    preventIdle: u,
                    quest: r,
                    questContent: a,
                    questContentPosition: c,
                    sourceQuestContent: d,
                    ...E
                } = e,
                C = (0, q.wW)(),
                p = s.useRef(null),
                A = s.useCallback(() => {
                    ((0, f.r)({
                        type: g.F.CLICK_INTERNAL,
                        adCreativeType: o.p.QUEST,
                        adCreativeId: r.id,
                        questContentCTA: N.Cy.OPEN_CONTEXT_MENU,
                        surfaceId: a,
                        sourceQuestContent: d,
                        impressionId: C(),
                        questContentPosition: c,
                    }),
                        null != n && n());
                }, [n, r.id, a, c, d, C]);
            return (0, i.jsx)(_.Y, {
                targetElementRef: p,
                onRequestOpen: A,
                onRequestClose: l,
                renderPopout: (e) => {
                    let { closePopout: t } = e;
                    return u
                        ? (0, i.jsx)(m.A, {
                              children: (0, i.jsx)(y, {
                                  ...E,
                                  quest: r,
                                  questContent: a,
                                  questContentPosition: c,
                                  onClose: t,
                                  sourceQuestContent: d,
                              }),
                          })
                        : (0, i.jsx)(y, {
                              ...E,
                              quest: r,
                              questContent: a,
                              questContentPosition: c,
                              onClose: t,
                              sourceQuestContent: d,
                          });
                },
                animation: _.Y.Animation.NONE,
                children: (e) => (0, i.jsx)("div", { ref: p, children: t(e) }),
            });
        },
    },
);
