n.d(t, { default: () => V });
var i = n(477900),
    s = n(582128),
    l = n(506988),
    a = n(859799),
    r = n(581405),
    o = n(503698),
    d = n.n(o),
    c = n(323889),
    u = n(663417),
    m = n(683071),
    h = n(975807),
    x = n(438457),
    N = n(144779),
    g = n(449010);
let j = (0, n(945810).mj)({
    name: "2026-12-quest-join-server-banner",
    kind: "user",
    defaultConfig: { showBanner: !1 },
    variations: { 0: { showBanner: !1 }, 1: { showBanner: !0 } },
});
var v = n(590202),
    C = n(971649),
    f = n(108811),
    p = n(630037),
    I = n(855986),
    E = n(834730),
    A = n(664343),
    _ = n(573435),
    L = n(554783),
    T = n(90084),
    b = n(145497),
    k = n(42780),
    y = n(287809),
    R = n(486020),
    O = n(537975),
    M = n(146587),
    S = n(66980);
function F(e) {
    return (0, i.jsx)(E.E, { tag: "span", variant: "body-xs/medium", color: "text-default", children: e });
}
function q(e) {
    let { guildId: t, isJoined: n, showBanner: l, hasNotice: a = !1 } = e,
        { guildProfile: r, fetchGuildProfile: o } = (0, T.u)(t),
        c = (0, I.bG)([y.default], () => y.default.getCurrentUser());
    if (
        (s.useEffect(() => {
            o();
        }, [o]),
        null == r)
    )
        return null;
    let u = (0, R.V0)(r.icon) ? r.icon : R.Ay.getGuildIconURL({ id: r.id, icon: r.icon, size: 64 });
    return (0, i.jsxs)("div", {
        className: d()(S.E8, { [S.lM]: n, [S.K1]: a }),
        children: [
            !l &&
                null != r.icon &&
                (0, i.jsxs)("div", {
                    className: S.mh,
                    "aria-hidden": "true",
                    children: [
                        (0, i.jsx)("div", { className: S.XV }),
                        (0, i.jsx)("img", { className: S.ZO, src: u ?? void 0, alt: "" }),
                    ],
                }),
            l && (0, i.jsx)(k.J$, { profile: r, className: S.vK }),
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
                            children: (0, i.jsx)(b.j, {
                                guildId: r.id,
                                guildName: r.name,
                                guildIcon: r.icon,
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
                                children: r.name,
                            }),
                            (0, i.jsx)(L.A, { guild: (0, O.b9)(r), tooltipColor: A.oM.PRIMARY, size: 16 }),
                        ],
                    }),
                    null != r.description && r.description.trim().length > 0
                        ? (0, i.jsx)(E.E, {
                              variant: "body-xs/normal",
                              color: "text-subtle",
                              lineClamp: 3,
                              children: r.description,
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
                                                      children: (0, i.jsx)(b.j, {
                                                          guildId: r.id,
                                                          guildName: r.name,
                                                          guildIcon: r.icon,
                                                          iconSize: 20,
                                                      }),
                                                  }),
                                              }),
                                              null != c &&
                                                  (0, i.jsx)("img", {
                                                      className: S.Wn,
                                                      src: c.getAvatarURL(void 0, 20),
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
                                                      count: r.onlineCount ?? 0,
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
                                                      count: r.memberCount ?? 0,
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
function B(e) {
    let { quest: t, sourceQuestContent: n, onClose: a } = e,
        r = t.config.taskConfigV2.tasks.ACHIEVEMENT_IN_PLATFORM,
        o = r?.entityIds[0],
        { showBanner: I } = j.useConfig({ location: "quest_achievement_in_platform_modal" }),
        [E, A] = s.useState(!1),
        [_, L] = s.useState(null),
        T = s.useRef(!1),
        b = (0, C.wW)(),
        k = t.userStatus?.completedAt != null,
        y = (0, p.D)({
            quest: t,
            questContent: l.uF.ACHIEVEMENT_IN_PLATFORM_MODAL,
            sourceQuestContent: n,
            shouldRedirectToQuestHome: !1,
            onCloseModal: a,
        });
    function R(e) {
        (0, x.r)({
            type: N.F.CLICK_INTERNAL,
            adCreativeType: c.p.QUEST,
            adCreativeId: t.id,
            questContentCTA: e,
            surfaceId: l.uF.ACHIEVEMENT_IN_PLATFORM_MODAL,
            sourceQuestContent: n,
            impressionId: b(),
        });
    }
    let O = (0, i.jsx)(f.A, {
        heading: M.intl.string(M.t.bnuYkB),
        subtitle: M.intl.format(M.t.VzNFbl, { serverName: t.config.messages.gameTitle }),
        ctaButton: k
            ? { text: M.intl.string(t.userStatus?.claimedAt != null ? M.t.vTgCWx : M.t.cfY4PE), onClick: y }
            : {
                  text: M.intl.string(M.t.bnuYkB),
                  onClick: () => {
                      null != r && (R(v.Cy.JOIN_SERVER), (0, h.A)(r.deepLink));
                  },
              },
        secondaryCtaButton: k
            ? void 0
            : {
                  text: M.intl.string(M.t.NO0i5i),
                  loading: E,
                  icon: u.RefreshIcon,
                  onClick: async function () {
                      if (!T.current) {
                          ((T.current = !0), A(!0), L(null), R(v.Cy.DEFIBRILLATOR_IN_PLATFORM_STATUS));
                          try {
                              let e = await (0, g.dF)(t.id);
                              null == e.completedAt && L(M.intl.string(M.t["5L6gL3"]));
                          } catch (e) {
                              L(
                                  M.intl.string(
                                      e instanceof Error && "status" in e && 429 === e.status ? M.t.pIsD81 : M.t.PNVeh1,
                                  ),
                              );
                          } finally {
                              ((T.current = !1), A(!1));
                          }
                      }
                  },
              },
        children: (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)("div", {
                    className: d()(w.Qs, { [w.bq]: k, [w.qZ]: null != _ && !k }),
                    children: (0, i.jsx)(q, { guildId: o, isJoined: k, showBanner: I }),
                }),
                null == _ || k
                    ? null
                    : (0, i.jsx)("div", {
                          className: w.lm,
                          children: (0, i.jsx)(m.w, { role: "status", type: "info", message: _ }),
                      }),
            ],
        }),
    });
    return (0, i.jsx)("div", { className: w.nd, children: O });
}
var U = n(577090);
let V = function (e) {
    let { initialQuest: t, sourceQuestContent: n, transitionState: s, onClose: o } = e,
        d = (0, a.C5)(t.id) ?? t;
    return (0, i.jsx)(r.A, {
        quest: d,
        questContent: l.uF.ACHIEVEMENT_IN_PLATFORM_MODAL,
        sourceQuestContent: n,
        ariaLabel: M.intl.string(M.t.bnuYkB),
        transitionState: s,
        onClose: o,
        isContentLoading: !1,
        contentHasError: !1,
        leftContent: (0, i.jsx)(B, { quest: d, sourceQuestContent: n, onClose: o }),
        location: U.rE.QUEST_INSTRUCTIONS,
    });
};
