i.d(t, { A: () => D });
var s = i(477900),
    n = i(582128),
    l = i(404938),
    a = i(935462),
    r = i(834730),
    c = i(289873),
    o = i(227168),
    d = i(323889),
    u = i(43990),
    m = i(366010),
    x = i(534514),
    h = i(736653),
    j = i(870273),
    v = i(760914),
    g = i(971649),
    C = i(557637),
    p = i(918338),
    N = i(491145),
    y = i(818348),
    f = i(146587),
    b = i(733908);
function k(e) {
    let { quest: t } = e,
        i = (0, h.Ay)(),
        n = (0, m.M)(i) ? y.NJ.DARK : y.NJ.LIGHT,
        l = (0, v.tW)(t, v.fY.LOGO_TYPE, n);
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(C._M, {
                id: "SplitQuestModal_hero",
                children: (e) =>
                    (0, s.jsx)(p.A, {
                        quest: t,
                        imageSize: (0, p.k)(),
                        variant: "modalPanel",
                        isInteracting: !0,
                        assetRef: e,
                    }),
            }),
            (0, s.jsx)("div", {
                className: b.Lt,
                children: (0, s.jsx)(C._M, {
                    id: "SplitQuestModal_logotype",
                    children: (e) =>
                        (0, s.jsx)("img", {
                            ref: e,
                            className: b.a$,
                            alt: f.intl.formatToPlainString(f.t.rtm15P, { name: t.config.messages.gameTitle }),
                            src: l.url,
                        }),
                }),
            }),
        ],
    });
}
function T(e) {
    let { quest: t, title: i, subtitle: n } = e,
        l = (0, h.Ay)(),
        a = (0, m.M)(l) ? y.NJ.DARK : y.NJ.LIGHT;
    return (0, s.jsxs)("div", {
        className: b.Th,
        children: [
            (0, s.jsx)(C._M, {
                id: "SplitQuestModal_gameTile",
                children: (e) =>
                    (0, s.jsx)("img", {
                        ref: e,
                        className: b.rw,
                        alt: f.intl.formatToPlainString(f.t.rtm15P, { name: t.config.messages.gameTitle }),
                        src: (0, v.tW)(t, v.fY.GAME_TILE, a).url,
                    }),
            }),
            (0, s.jsxs)("div", {
                className: b.Ly,
                children: [
                    (0, s.jsx)(x.D, {
                        variant: "heading-sm/semibold",
                        color: "text-strong",
                        className: b.fx,
                        children: i,
                    }),
                    (0, s.jsx)(r.E, { variant: "body-sm/medium", color: "text-subtle", children: n }),
                ],
            }),
        ],
    });
}
function S(e) {
    let { quest: t, questContent: i, sourceQuestContent: n, location: l, preCtaClick: a } = e,
        r = (0, g.wW)(),
        c = (0, g.go)(),
        o = (0, j.Jf)({ quest: t, questContent: i, getImpressionId: r, preCtaClick: a, sourceQuestContent: n }),
        m = (0, N.A)(t, { impressionId: c, sourceQuestContent: n }, a) ?? o;
    return (0, s.jsxs)("div", {
        className: b.kL,
        children: [
            (0, s.jsxs)(C.y5, {
                source: l,
                adCreativeId: t.id,
                adCreativeType: d.p.QUEST,
                isPreview: t.preview,
                children: [
                    (0, s.jsx)(k, { quest: t }),
                    (0, s.jsx)(T, { quest: t, title: m.title, subtitle: m.subtitle }),
                ],
            }),
            (0, s.jsx)("div", {
                className: b.z1,
                children: (0, s.jsx)(u.$, {
                    fullWidth: !0,
                    variant: m.ctaVariant,
                    size: "md",
                    text: m.ctaText,
                    onClick: m.onClickCta,
                }),
            }),
        ],
    });
}
var E = i(815021),
    M = i(408278),
    _ = i(173936),
    L = i(590202),
    q = i(814793),
    A = i(201805),
    Q = i(88561);
function I(e) {
    let { quest: t, questContent: i, sourceQuestContent: l, onClose: a } = e,
        r = (0, q.E0)(t.config),
        c = (0, A.Lk)({
            isShareable: r,
            questId: t.id,
            trackingCtx: n.useMemo(
                () => ({ content: i, ctaContent: L.Cy.COPY_QUEST_URL, sourceQuestContent: l }),
                [i, l],
            ),
        });
    return (0, s.jsxs)("div", {
        className: Q.n,
        children: [
            r &&
                (0, s.jsx)(M.K, {
                    size: "sm",
                    variant: "overlay-secondary",
                    icon: _.LinkIcon,
                    "aria-label": f.intl.string(f.t.WqhZss),
                    onClick: c,
                }),
            (0, s.jsx)(E.J, { size: "sm", variant: "overlay-secondary", onClick: a }),
        ],
    });
}
var W = i(436511);
function z(e) {
    let { onClose: t, transitionState: i, title: n, description: a } = e;
    return (0, s.jsx)(l.a, {
        size: "md",
        title: n,
        actions: [{ variant: "primary", text: f.intl.string(f.t.cpT0Cq), onClick: t }],
        onClose: t,
        transitionState: i,
        children: (0, s.jsx)(r.E, { variant: "body-md/medium", color: "text-subtle", children: a }),
    });
}
function D(e) {
    let {
        quest: t,
        questContent: i,
        sourceQuestContent: n,
        ariaLabel: l,
        transitionState: r,
        onClose: d,
        leftContent: u,
        preCtaClick: m,
        isContentLoading: x,
        contentHasError: h,
        errorTitle: j,
        errorDescription: v,
        location: g,
    } = e;
    return h
        ? (0, s.jsx)(z, {
              onClose: d,
              transitionState: r,
              title: j ?? f.intl.string(f.t["9cfXek"]),
              description: v ?? f.intl.string(f.t.nYQyEg),
          })
        : (0, s.jsx)(o.R, {
              questOrQuests: t,
              questContent: i,
              sourceQuestContent: n,
              children: (e) =>
                  (0, s.jsxs)(a.EO, {
                      "data-migration-pending": !0,
                      transitionState: r,
                      size: a.rI.DYNAMIC,
                      className: W.yl,
                      "aria-label": l,
                      parentComponent: "QuestSplitModalBase",
                      children: [
                          (0, s.jsx)(I, { quest: t, questContent: i, sourceQuestContent: n, onClose: d }),
                          x ? (0, s.jsx)(c.y, { className: W.u1, type: c.y.Type.WANDERING_CUBES }) : null,
                          (0, s.jsx)("div", {
                              ref: e,
                              className: W.BM,
                              style: { visibility: x ? "hidden" : "visible" },
                              children: (0, s.jsxs)("div", {
                                  className: W.jE,
                                  children: [
                                      (0, s.jsx)("div", { className: W._H, children: u }),
                                      (0, s.jsx)("div", {
                                          className: W.xK,
                                          children: (0, s.jsx)(S, {
                                              quest: t,
                                              questContent: i,
                                              sourceQuestContent: n,
                                              location: g,
                                              preCtaClick: m,
                                          }),
                                      }),
                                  ],
                              }),
                          }),
                      ],
                  }),
          });
}
