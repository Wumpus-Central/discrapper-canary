n.d(t, { default: () => B });
var i = n(477900),
    s = n(582128),
    a = n(506988),
    l = n(859799),
    r = n(581405),
    o = n(503698),
    d = n.n(o),
    c = n(323889),
    u = n(663417),
    m = n(683071),
    h = n(975807),
    x = n(438457),
    N = n(144779),
    g = n(90084),
    j = n(449010),
    v = n(590202),
    C = n(971649),
    f = n(108811),
    p = n(630037),
    I = n(855986),
    E = n(834730),
    A = n(664343),
    _ = n(573435),
    L = n(554783),
    T = n(145497),
    b = n(42780),
    k = n(287809),
    y = n(486020),
    R = n(537975);
let O = (0, n(945810).mj)({
    name: "2026-12-quest-join-server-banner",
    kind: "user",
    defaultConfig: { showBanner: !1 },
    variations: { 0: { showBanner: !1 }, 1: { showBanner: !0 } },
});
var M = n(146587),
    S = n(66980);
function F(e) {
    return (0, i.jsx)(E.E, { tag: "span", variant: "body-xs/medium", color: "text-default", children: e });
}
function q(e) {
    let { guild: t, isJoined: n, hasNotice: s = !1 } = e,
        a = (0, I.bG)([k.default], () => k.default.getCurrentUser()),
        { showBanner: l } = O.useConfig({ location: "quest_achievement_in_platform_modal" }),
        r = (0, y.V0)(t.icon) ? t.icon : y.Ay.getGuildIconURL({ id: t.id, icon: t.icon, size: 64 });
    return (0, i.jsxs)("div", {
        className: d()(S.E8, { [S.lM]: n, [S.K1]: s }),
        children: [
            !l &&
                null != t.icon &&
                (0, i.jsxs)("div", {
                    className: S.mh,
                    "aria-hidden": "true",
                    children: [
                        (0, i.jsx)("div", { className: S.XV }),
                        (0, i.jsx)("img", { className: S.ZO, src: r ?? void 0, alt: "" }),
                    ],
                }),
            l && (0, i.jsx)(b.J$, { profile: t, className: S.vK }),
            (0, i.jsxs)("div", {
                className: S.XO,
                style: { paddingTop: l ? 59 : void 0 },
                children: [
                    (0, i.jsx)(_.Ay, {
                        mask: _.hW.CLAN_ICON,
                        width: 42,
                        height: 42,
                        children: (0, i.jsx)("div", {
                            className: S.$f,
                            "aria-hidden": "true",
                            children: (0, i.jsx)(T.j, {
                                guildId: t.id,
                                guildName: t.name,
                                guildIcon: t.icon,
                                iconSize: 40,
                            }),
                        }),
                    }),
                    (0, i.jsxs)("div", {
                        className: S.D_,
                        children: [
                            (0, i.jsx)(E.E, {
                                tag: "span",
                                variant: "heading-sm/medium",
                                color: "text-default",
                                lineClamp: 1,
                                children: t.name,
                            }),
                            (0, i.jsx)(L.A, { guild: (0, R.b9)(t), tooltipColor: A.oM.PRIMARY, size: 16 }),
                        ],
                    }),
                    null != t.description && t.description.trim().length > 0
                        ? (0, i.jsx)(E.E, {
                              variant: "body-xs/normal",
                              color: "text-subtle",
                              lineClamp: 3,
                              children: t.description,
                          })
                        : null,
                    (0, i.jsx)("div", {
                        className: S.qr,
                        "aria-live": "polite",
                        "aria-atomic": "true",
                        children: n
                            ? (0, i.jsxs)("div", {
                                  className: S.xU,
                                  children: [
                                      (0, i.jsxs)("div", {
                                          className: S.tO,
                                          "aria-hidden": "true",
                                          children: [
                                              (0, i.jsx)(_.Ay, {
                                                  mask: _.hW.CLAN_ICON,
                                                  width: 22,
                                                  height: 22,
                                                  children: (0, i.jsx)("div", {
                                                      className: S.$f,
                                                      children: (0, i.jsx)(T.j, {
                                                          guildId: t.id,
                                                          guildName: t.name,
                                                          guildIcon: t.icon,
                                                          iconSize: 20,
                                                      }),
                                                  }),
                                              }),
                                              null != a &&
                                                  (0, i.jsx)("img", {
                                                      className: S.Wn,
                                                      src: a.getAvatarURL(void 0, 20),
                                                      alt: "",
                                                  }),
                                          ],
                                      }),
                                      (0, i.jsx)(E.E, {
                                          variant: "body-xs/semibold",
                                          color: "text-feedback-positive",
                                          children: M.intl.string(M.t.IlqtL9),
                                      }),
                                  ],
                              })
                            : (0, i.jsxs)("div", {
                                  className: S.tQ,
                                  children: [
                                      (0, i.jsxs)("div", {
                                          className: S.U9,
                                          children: [
                                              (0, i.jsx)("span", { className: S.RS, "aria-hidden": "true" }),
                                              (0, i.jsx)(E.E, {
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  children: M.intl.format(M.t["4q108g"], {
                                                      count: t.onlineCount ?? 0,
                                                      countHook: F,
                                                  }),
                                              }),
                                          ],
                                      }),
                                      (0, i.jsxs)("div", {
                                          className: S.U9,
                                          children: [
                                              (0, i.jsx)("span", { className: S.kq, "aria-hidden": "true" }),
                                              (0, i.jsx)(E.E, {
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  children: M.intl.format(M.t["1DuiGd"], {
                                                      count: t.memberCount ?? 0,
                                                      countHook: F,
                                                  }),
                                              }),
                                          ],
                                      }),
                                  ],
                              }),
                    }),
                ],
            }),
        ],
    });
}
var w = n(79493);
function U(e) {
    let { quest: t, sourceQuestContent: n, onClose: l } = e,
        r = t.config.taskConfigV2.tasks.ACHIEVEMENT_IN_PLATFORM,
        o = r?.entityIds[0],
        [I, E] = s.useState(!1),
        [A, _] = s.useState(null),
        L = s.useRef(!1),
        T = (0, C.wW)(),
        b = t.userStatus?.completedAt != null,
        k = (0, p.D)({
            quest: t,
            questContent: a.uF.ACHIEVEMENT_IN_PLATFORM_MODAL,
            sourceQuestContent: n,
            shouldRedirectToQuestHome: !1,
            onCloseModal: l,
        }),
        { guildProfile: y, fetchGuildProfile: R } = (0, g.u)(o);
    function O(e) {
        (0, x.r)({
            type: N.F.CLICK_INTERNAL,
            adCreativeType: c.p.QUEST,
            adCreativeId: t.id,
            questContentCTA: e,
            surfaceId: a.uF.ACHIEVEMENT_IN_PLATFORM_MODAL,
            sourceQuestContent: n,
            impressionId: T(),
        });
    }
    s.useEffect(() => {
        R();
    }, [R]);
    let S = (0, i.jsx)(f.A, {
        heading: M.intl.string(M.t.bnuYkB),
        subtitle: M.intl.format(M.t.VzNFbl, { serverName: t.config.messages.gameTitle }),
        ctaButton: b
            ? { text: M.intl.string(t.userStatus?.claimedAt != null ? M.t.vTgCWx : M.t.cfY4PE), onClick: k }
            : {
                  text: M.intl.string(M.t.bnuYkB),
                  onClick: () => {
                      null != r && (O(v.Cy.JOIN_SERVER), (0, h.A)(r.deepLink), l());
                  },
              },
        secondaryCtaButton: b
            ? void 0
            : {
                  text: M.intl.string(M.t.NO0i5i),
                  loading: I,
                  icon: u.RefreshIcon,
                  onClick: async function () {
                      if (!L.current) {
                          ((L.current = !0), E(!0), _(null), O(v.Cy.DEFIBRILLATOR_IN_PLATFORM_STATUS));
                          try {
                              let e = await (0, j.dF)(t.id);
                              null == e.completedAt && _(M.intl.string(M.t["5L6gL3"]));
                          } catch (e) {
                              _(
                                  M.intl.string(
                                      e instanceof Error && "status" in e && 429 === e.status ? M.t.pIsD81 : M.t.PNVeh1,
                                  ),
                              );
                          } finally {
                              ((L.current = !1), E(!1));
                          }
                      }
                  },
              },
        children: (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)("div", {
                    className: d()(w.Qs, { [w.bq]: b, [w.qZ]: null != A && !b }),
                    children: null != y && (0, i.jsx)(q, { guild: y, isJoined: b }),
                }),
                null == A || b
                    ? null
                    : (0, i.jsx)("div", {
                          className: w.lm,
                          children: (0, i.jsx)(m.w, { role: "status", type: "info", message: A }),
                      }),
            ],
        }),
    });
    return (0, i.jsx)("div", { className: w.nd, children: S });
}
var V = n(577090);
let B = function (e) {
    let { initialQuest: t, sourceQuestContent: n, transitionState: s, onClose: o } = e,
        d = (0, l.C5)(t.id) ?? t;
    return (0, i.jsx)(r.A, {
        quest: d,
        questContent: a.uF.ACHIEVEMENT_IN_PLATFORM_MODAL,
        sourceQuestContent: n,
        ariaLabel: M.intl.string(M.t.bnuYkB),
        transitionState: s,
        onClose: o,
        isContentLoading: !1,
        contentHasError: !1,
        leftContent: (0, i.jsx)(U, { quest: d, sourceQuestContent: n, onClose: o }),
        location: V.rE.QUEST_INSTRUCTIONS,
    });
};
