(n.d(t, { A: () => lZ }), n(775443));
var l,
    i,
    s,
    a,
    r = n(477900),
    o = n(582128),
    c = n(430690),
    d = n(793574),
    u = n(149468),
    m = n(688810),
    p = n(989837),
    h = n(485878),
    A = n(855986),
    f = n(95362),
    x = n(696986),
    N = n(435582),
    E = n(283488),
    g = n(264322),
    C = n(429913),
    _ = n(500049),
    I = n(735991),
    j = n(717048),
    y = n(503698),
    v = n.n(y),
    P = n(320448),
    S = n(559647),
    b = n(834730),
    T = n(939249),
    L = n(346055),
    R = n(43990),
    O = n(534514),
    k = n(155718),
    M = n(775602),
    U = n(721768),
    H = n(842209),
    D = n(392054),
    w = n(972995),
    W = n(390756),
    V = n(188567),
    B = n(211401),
    F = n(71393);
function G(e) {
    return o.useMemo(
        () =>
            "contextless" === e.type
                ? { channel: void 0, guild: void 0 }
                : { channel: e.channel, guild: F.A.getGuild(e.channel.guild_id) },
        [e],
    );
}
var z = n(56494),
    $ = n(26909),
    X = n(503406),
    K = n(927813),
    Y = n(60809),
    q = n(212613),
    Z = n(265872),
    Q = n(112173),
    J = n(165862),
    ee = n(477782),
    et = n(792996),
    en = n(232647);
function el(e) {
    let { sortOrder: t, onSortOptionClick: n, closePopout: l } = e;
    return (0, r.jsx)("div", {
        className: v()(Y.Wx, en.k),
        children: (0, r.jsx)(J.W, {
            "data-menu-migrated": !0,
            navId: "command-list-sort",
            "aria-label": et.intl.string(et.t.Ugo9ud),
            hideScroller: !0,
            onClose: l,
            onSelect: l,
            children: (0, r.jsxs)(ee.rX, {
                label: et.intl.string(et.t.yeYaHf),
                children: [
                    (0, r.jsx)(ee.iD, {
                        id: "sort-by-popular",
                        group: "sort-by",
                        label: et.intl.string(et.t.SzxiqK),
                        action: () => {
                            (n(Y.Ug.POPULAR), l());
                        },
                        checked: t === Y.Ug.POPULAR,
                    }),
                    (0, r.jsx)(ee.iD, {
                        id: "sort-by-alphabetical",
                        group: "sort-by",
                        label: et.intl.string(et.t.m8xsti),
                        action: () => {
                            (n(Y.Ug.ALPHABETICAL), l());
                        },
                        checked: t === Y.Ug.ALPHABETICAL,
                    }),
                ],
            }),
        }),
    });
}
function ei(e) {
    let t,
        { sortOrder: n, onSortOptionClick: l } = e,
        i = o.useRef(null);
    switch (n) {
        case Y.Ug.POPULAR:
            t = et.intl.string(et.t.SzxiqK);
            break;
        case Y.Ug.ALPHABETICAL:
            t = et.intl.string(et.t.m8xsti);
    }
    return (0, r.jsx)(Z.Y, {
        targetElementRef: i,
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, r.jsx)(el, { sortOrder: n, onSortOptionClick: l, closePopout: t });
        },
        position: "bottom",
        align: "left",
        children: (e) =>
            (0, r.jsx)(R.$, {
                ...e,
                buttonRef: i,
                size: "sm",
                variant: "secondary",
                "aria-label": et.intl.string(et.t.yeYaHf),
                icon: Q.ArrowsUpDownIcon,
                text: t,
            }),
    });
}
var es = n(652215),
    ea = n(73510),
    er = n(65836),
    eo = n(822160);
let ec = "placeholder",
    ed = [, , , , ,].fill(ec);
function eu(e) {
    let { context: t, command: n, section: l, sectionName: i } = e,
        s = o.useCallback(() => {
            let e = p.A.entrypoint();
            (B.k(_.Se.COMMAND),
                (0, W.Mv)({ command: n, location: D.Oh.APP_LAUNCHER_APPLICATION_VIEW, sectionName: i }),
                "channel" === t.type &&
                    (U.Gf({
                        channelId: t.channel.id,
                        command: n,
                        section: l,
                        location: D.Oh.APP_LAUNCHER_APPLICATION_VIEW,
                        sectionName: i,
                        source: e,
                        commandOrigin: D.iw.APPLICATION_LAUNCHER,
                    }),
                    V._.dispatch(es.jej.FOCUS_CHANNEL_TEXT_AREA, { channelId: t.channel.id })));
        }, [t, n, l, i]),
        a = (n.options?.length ?? 0) > 0,
        c = o.useMemo(() => (0, q.SD)(n.displayDescription, void 0), [n.displayDescription]),
        d = o.useMemo(
            () =>
                (0, r.jsxs)("div", {
                    className: eo.sd,
                    children: [
                        (0, r.jsx)(b.E, { variant: "body-sm/semibold", color: "text-strong", children: n.displayName }),
                        (0, r.jsx)(b.E, { variant: "body-xs/medium", color: "text-muted", lineClamp: 1, children: c }),
                    ],
                }),
            [n.displayName, c],
        );
    return (0, r.jsxs)(T.D, {
        className: eo.G5,
        onClick: s,
        children: [
            (0, r.jsx)(L.M, { className: eo.fg, children: d }),
            a ? (0, r.jsx)(P.ChevronSmallRightIcon, {}) : (0, r.jsx)(ep, { context: t, command: n, sectionName: i }),
        ],
    });
}
function em() {
    let e = (0, A.bG)([M.Ay], () => M.Ay.useReducedMotion),
        { styleLarge: t, styleSmall: n } = o.useMemo(
            () => ({
                styleLarge: { width: `${10 + 20 * Math.random()}%`, height: "auto" },
                styleSmall: { width: `${30 + 60 * Math.random()}%`, height: "auto" },
            }),
            [],
        ),
        l = o.useMemo(
            () =>
                (0, r.jsxs)("div", {
                    className: eo.Vc,
                    children: [
                        (0, r.jsx)("div", {
                            className: er.jC,
                            style: t,
                            children: (0, r.jsx)(b.E, {
                                className: er.R,
                                variant: "body-sm/semibold",
                                color: "text-strong",
                                lineClamp: 1,
                                children: "_",
                            }),
                        }),
                        (0, r.jsx)("div", {
                            className: er.jC,
                            style: n,
                            children: (0, r.jsx)(b.E, {
                                className: er.R,
                                variant: "body-xs/medium",
                                color: "text-muted",
                                lineClamp: 1,
                                children: "_",
                            }),
                        }),
                    ],
                }),
            [t, n],
        );
    return (0, r.jsx)("div", { className: v()(eo.G5, er.NX, { [er.cb]: e }), children: l });
}
function ep(e) {
    let { context: t, command: n, sectionName: l } = e;
    ((0, g.A4)(!0, !0), (0, g.SD)(t, !0, !0));
    let i = G(t),
        [s, a] = o.useState(!1),
        c = o.useCallback(
            async (e) => {
                if ("channel" !== t.type) return;
                e.stopPropagation();
                let s = p.A.lastShownEntrypoint();
                try {
                    let { isAuthorized: e } = await (0, w.q)({
                        applicationId: n.applicationId,
                        channel: t.channel,
                        commandIntegrationTypes: n.integration_types,
                        appLauncherContext: {
                            entrypoint: s,
                            location: D.Oh.APP_LAUNCHER_APPLICATION_VIEW,
                            sectionName: l,
                        },
                    });
                    e &&
                        (await (0, I.MJ)({
                            command: n,
                            optionValues: {},
                            context: i,
                            sectionName: l,
                            commandOrigin: D.iw.APP_LAUNCHER_APPLICATION_VIEW,
                        }),
                        B.k(_.Se.COMMAND));
                } finally {
                    a(!1);
                }
            },
            [n, t, l, i],
        );
    return (0, r.jsx)(R.$, {
        type: "submit",
        onClick: c,
        disabled: s,
        variant: "secondary",
        "aria-label": et.intl.formatToPlainString(et.t.UXw6W2, { commandName: n.untranslatedName }),
        text: et.intl.string(et.t.TXNS7S),
        icon: S.SendMessageIcon,
        iconPosition: "end",
        size: "md",
    });
}
function eh(e) {
    let { context: t, commands: n, section: l, headerName: i, sectionName: s, children: a } = e;
    return 0 === n.length
        ? null
        : (0, r.jsxs)(r.Fragment, {
              children: [
                  (0, r.jsxs)("div", {
                      className: eo.Zp,
                      children: [(0, r.jsx)(O.D, { variant: "heading-xs/semibold", children: i }), a],
                  }),
                  (0, r.jsx)("ul", {
                      className: eo.dO,
                      "aria-label": i,
                      children: n.map((e, n) =>
                          e === ec
                              ? (0, r.jsx)(em, {}, e + n)
                              : (0, r.jsx)(eu, { context: t, command: e, section: l, sectionName: s }, e.id),
                      ),
                  }),
              ],
          });
}
function eA(e) {
    let { context: t, application: n, sectionName: l, installOnDemand: i, setHasCommands: s } = e,
        {
            filterSection: a,
            commandsByActiveSection: c,
            sectionDescriptors: d,
            loading: u,
        } = H.cu({
            context: t,
            filters: { commandTypes: [k.kc.CHAT] },
            options: {
                placeholderCount: 0,
                limit: 10,
                includeFrecency: !0,
                allowApplicationState: i,
                installOnDemand: i,
                applicationId: n.id,
            },
            allowFetch: !0,
        }),
        m = d.find((e) => e.id === n.id) ?? null,
        {
            sortOrder: p,
            setSortOrder: h,
            commands: A,
            canSort: f,
        } = (function (e) {
            let { sectionId: t, commandsByActiveSection: n } = e,
                [l, i] = o.useState(Y.Ug.ALPHABETICAL),
                s = o.useMemo(() => n.find((e) => e.section.id === t)?.data ?? [], [n, t]),
                { popularSortedCommands: a, canSort: r } = (function (e) {
                    let { alphabeticalSortedCommands: t } = e;
                    return o.useMemo(() => {
                        if (t.length <= 1) return { popularSortedCommands: t, canSort: !1 };
                        let e = !1,
                            n = t.map(
                                (t, n) => (
                                    (e = e || null != t.global_popularity_rank),
                                    { command: t, alphabeticalSortIndex: n }
                                ),
                            );
                        return e
                            ? (n.sort((e, t) => {
                                  let n = e.command.global_popularity_rank,
                                      l = t.command.global_popularity_rank;
                                  if (null != n && null != l) {
                                      if (n !== l) return n - l;
                                  } else if (null != n) return -1;
                                  else if (null != l) return 1;
                                  return e.alphabeticalSortIndex - t.alphabeticalSortIndex;
                              }),
                              {
                                  popularSortedCommands: n.map((e) => {
                                      let { command: t } = e;
                                      return t;
                                  }),
                                  canSort: !0,
                              })
                            : { popularSortedCommands: t, canSort: !1 };
                    }, [t]);
                })({ alphabeticalSortedCommands: s });
            (o.useEffect(() => {
                X.Di(t, { dontRefetchMs: K.A.Millis.DAY });
            }, [t]),
                o.useLayoutEffect(() => {
                    r && i(Y.Ug.POPULAR);
                }, [r]));
            let c = s;
            switch (l) {
                case Y.Ug.POPULAR:
                    c = a;
                    break;
                case Y.Ug.ALPHABETICAL:
                    c = s;
            }
            return { sortOrder: l, setSortOrder: i, commands: c, canSort: r };
        })({ sectionId: n.id, commandsByActiveSection: c });
    o.useEffect(() => {
        a(n.id);
    }, [n.id, a]);
    let x = (function (e) {
        let { context: t, commands: n, limit: l = n.length } = e,
            i = G(t),
            s = (0, z.F)(i),
            a = o.useMemo(() => n.reduce((e, t) => ((e[t.id] = t), e), {}), [n]);
        return o.useMemo(
            () =>
                s
                    .map((e) => a[e])
                    .filter((e) => null != e)
                    .sort((e, t) => {
                        let n = $.Ay.getScoreWithoutLoadingLatest(i, e);
                        return $.Ay.getScoreWithoutLoadingLatest(i, t) - n;
                    })
                    .slice(0, l),
            [s, a, i, l],
        );
    })({ context: t, commands: A, limit: 5 });
    return (o.useEffect(() => {
        s(A.length > 0);
    }, [s, A]),
    u || 0 !== A.length)
        ? (0, r.jsxs)("ul", {
              className: eo.hQ,
              children: [
                  (0, r.jsx)(eh, {
                      context: t,
                      section: m,
                      commands: x,
                      headerName: et.intl.string(et.t.acSE0h),
                      sectionName: l,
                  }),
                  (0, r.jsx)(eh, {
                      context: t,
                      section: m,
                      commands: u ? ed : A,
                      headerName: et.intl.string(et.t.DUU9L3),
                      sectionName: l,
                      children: f && (0, r.jsx)(ei, { sortOrder: p, onSortOptionClick: h }),
                  }),
              ],
          })
        : null;
}
var ef = n(310784),
    ex = n.n(ef),
    eN = n(435558),
    eE = n.n(eN),
    eg = n(462887),
    eC = n(602853),
    e_ = n(646514),
    eI = n(736653),
    ej = n(654107),
    ey = n(998304),
    ev = n(548411),
    eP = n(434743);
function eS(e) {
    let { className: t } = e,
        { goBack: n } = (0, h.uM)(),
        l = o.useCallback(() => {
            n();
        }, [n]);
    return (0, r.jsx)(T.D, {
        onClick: l,
        className: v()(eP.v, t),
        "aria-label": et.intl.string(et.t.ybUZql),
        children: (0, r.jsx)(ev.ArrowLargeLeftIcon, { size: "sm", color: e_.A.colors.INTERACTIVE_TEXT_ACTIVE }),
    });
}
var eb = n(991690),
    eT = n(858899),
    eL = n(173936),
    eR = n(192308),
    eO = n(365199),
    ek = n(658575),
    eM = n(342384),
    eU = n(48726),
    eH = n(878014),
    eD = n(50268),
    ew = n(928658),
    eW = n(327891),
    eV = n(967198),
    eB = n(287809),
    eF = n(129230),
    eG = n(957565),
    ez = n(692848),
    e$ = n(442433),
    eX = n(700210),
    eK = n(253932);
function eY(e) {
    let { application: t } = e,
        n = eV.A.getGuildId() ?? void 0;
    return (0, eX.A)({
        application: t,
        guildId: n,
        onItemClick: function () {
            ((0, eR.Oo)(Y.gS), (0, B.k)(_.Se.DISMISSED));
        },
    });
}
function eq(e) {
    let { application: t, onSelect: n } = e,
        l = eK.Q_.useSetting(),
        i = (0, eD.A)({ id: t.id, label: et.intl.string(et.t["+NP/b2"]) }),
        s = eY({ application: t });
    return (0, r.jsxs)(J.W, {
        "data-menu-migrated-auto": !0,
        navId: "activity-shelf-item-context",
        onClose: e$.Z_,
        "aria-label": et.intl.string(et.t.WkcHT9),
        onSelect: n,
        children: [
            null != s && (0, r.jsx)(ee.rX, { children: s }, "manage-app-actions"),
            l && (0, r.jsx)(ee.rX, { children: i }, "developer-actions"),
        ],
    });
}
var eZ = n(221959);
function eQ(e) {
    let { application: t, context: l, className: i, sectionName: s } = e,
        a = o.useRef(null),
        c = (0, A.bG)([p.A], () => p.A.entrypoint()),
        d = (0, I.Pp)(t),
        m = (0, eU.A)((0, I.SU)(t)),
        h = (0, ek.G)(t.id),
        f = (0, A.bG)([eV.A], () => eV.A.getGuildId() ?? void 0, []),
        x = {
            location: D.Oh.APP_LAUNCHER_APPLICATION_VIEW_MORE_MENU,
            application_id: t.id,
            section_name: s,
            source: p.A.lastShownEntrypoint(),
        },
        N = eB.default.getCurrentUser(),
        E = (0, eD.A)({ id: t.id, label: et.intl.string(et.t["+NP/b2"]) }),
        g = eY({ application: t }),
        C = (0, eH.W)(t, eb.U.MAIN),
        _ = "channel" === l.type ? l.channel : void 0;
    return (0, r.jsxs)("div", {
        className: eZ.k,
        children: [
            (0, r.jsx)(T.D, {
                onClick: () => {
                    let e = C ? (0, eM.W)({ applicationId: t.id, referrerId: N?.id }) : (0, eM.V)({ id: t.id, ...d });
                    ((0, eG.C)(e, () => (0, eT.P0)({ text: et.intl.string(et.t["L/PwZf"]), variant: "success" })),
                        eF.default.track(es.HAw.APP_LAUNCHER_APPLICATION_LINK_COPIED, {
                            application_id: t.id,
                            source: c,
                        }));
                },
                className: v()(eZ.v, i),
                "aria-label": et.intl.string(et.t.WqhZss),
                children: (0, r.jsx)(eL.LinkIcon, { size: "sm", color: e_.A.colors.INTERACTIVE_TEXT_ACTIVE }),
            }),
            (0, r.jsx)(Z.Y, {
                targetElementRef: a,
                renderPopout: (e) => {
                    let { closePopout: l } = e;
                    return (0, r.jsxs)(J.W, {
                        "data-menu-needs-review": !0,
                        className: Y.qp,
                        navId: "app-details-more-menu",
                        onClose: l,
                        "aria-label": et.intl.string(et.t.AXIHpV),
                        onSelect: void 0,
                        children: [
                            (0, r.jsxs)(ee.rX, {
                                children: [
                                    h &&
                                        (0, r.jsx)(ee.Dr, {
                                            id: "open-storefront",
                                            label: et.intl.string(et.t.kRvlKJ),
                                            action: () => {
                                                (0, eR.mM)(async () => {
                                                    let { default: e } = await Promise.all([
                                                        n.e(978898),
                                                        n.e(538855),
                                                        n.e(464759),
                                                        n.e(942571),
                                                        n.e(412117),
                                                        n.e(263406),
                                                        n.e(1955),
                                                        n.e(341161),
                                                        n.e(410526),
                                                        n.e(202985),
                                                        n.e(603619),
                                                        n.e(175927),
                                                        n.e(470126),
                                                        n.e(315513),
                                                        n.e(149697),
                                                        n.e(128804),
                                                        n.e(60882),
                                                        n.e(71151),
                                                        n.e(227853),
                                                        n.e(286615),
                                                        n.e(735042),
                                                        n.e(311541),
                                                        n.e(795854),
                                                        n.e(870088),
                                                        n.e(300641),
                                                        n.e(571163),
                                                        n.e(586662),
                                                        n.e(831377),
                                                        n.e(611137),
                                                        n.e(709976),
                                                        n.e(750955),
                                                        n.e(953343),
                                                        n.e(279774),
                                                        n.e(763945),
                                                        n.e(261204),
                                                        n.e(25300),
                                                        n.e(686731),
                                                        n.e(807432),
                                                        n.e(873532),
                                                        n.e(590088),
                                                        n.e(807003),
                                                        n.e(46083),
                                                        n.e(889957),
                                                        n.e(747802),
                                                        n.e(716541),
                                                        n.e(906470),
                                                        n.e(736663),
                                                        n.e(730931),
                                                        n.e(361243),
                                                        n.e(616287),
                                                        n.e(419121),
                                                        n.e(121046),
                                                        n.e(489020),
                                                        n.e(919789),
                                                        n.e(669130),
                                                        n.e(802890),
                                                        n.e(82937),
                                                        n.e(987221),
                                                        n.e(253781),
                                                        n.e(675327),
                                                        n.e(82171),
                                                        n.e(157064),
                                                        n.e(560570),
                                                        n.e(336046),
                                                        n.e(58495),
                                                        n.e(156957),
                                                        n.e(586984),
                                                        n.e(84194),
                                                        n.e(258277),
                                                        n.e(866212),
                                                        n.e(706714),
                                                        n.e(762309),
                                                        n.e(340341),
                                                        n.e(918786),
                                                        n.e(352421),
                                                        n.e(970760),
                                                        n.e(701335),
                                                        n.e(257935),
                                                        n.e(724086),
                                                        n.e(358937),
                                                        n.e(448738),
                                                        n.e(206189),
                                                        n.e(142753),
                                                        n.e(804439),
                                                        n.e(275363),
                                                        n.e(795345),
                                                        n.e(894292),
                                                        n.e(153302),
                                                        n.e(88683),
                                                        n.e(239204),
                                                        n.e(923981),
                                                        n.e(750370),
                                                        n.e(972281),
                                                        n.e(307107),
                                                        n.e(896622),
                                                        n.e(466592),
                                                        n.e(73946),
                                                        n.e(228271),
                                                        n.e(387970),
                                                        n.e(847445),
                                                        n.e(547510),
                                                        n.e(966366),
                                                        n.e(983513),
                                                        n.e(76928),
                                                        n.e(699250),
                                                        n.e(528311),
                                                        n.e(406322),
                                                        n.e(309702),
                                                        n.e(665509),
                                                        n.e(70379),
                                                        n.e(417333),
                                                        n.e(968201),
                                                        n.e(777489),
                                                        n.e(127962),
                                                        n.e(749004),
                                                        n.e(863232),
                                                        n.e(517888),
                                                        n.e(332447),
                                                        n.e(11301),
                                                        n.e(959880),
                                                        n.e(951635),
                                                        n.e(22921),
                                                        n.e(77333),
                                                        n.e(910471),
                                                        n.e(813451),
                                                        n.e(430858),
                                                        n.e(667483),
                                                        n.e(364827),
                                                        n.e(942374),
                                                        n.e(827789),
                                                        n.e(960235),
                                                        n.e(486137),
                                                        n.e(365625),
                                                        n.e(80421),
                                                        n.e(206027),
                                                        n.e(393471),
                                                        n.e(637492),
                                                        n.e(633983),
                                                        n.e(198329),
                                                        n.e(678157),
                                                        n.e(223219),
                                                        n.e(130795),
                                                        n.e(10866),
                                                        n.e(313537),
                                                        n.e(544571),
                                                        n.e(40291),
                                                        n.e(733115),
                                                        n.e(406222),
                                                        n.e(761597),
                                                        n.e(373122),
                                                        n.e(540126),
                                                        n.e(221856),
                                                        n.e(686367),
                                                        n.e(971508),
                                                        n.e(755936),
                                                        n.e(147662),
                                                        n.e(316344),
                                                        n.e(920913),
                                                        n.e(274501),
                                                        n.e(965152),
                                                        n.e(692990),
                                                        n.e(305834),
                                                        n.e(745959),
                                                        n.e(858529),
                                                        n.e(481987),
                                                        n.e(595653),
                                                        n.e(958038),
                                                        n.e(719466),
                                                        n.e(352805),
                                                        n.e(576909),
                                                        n.e(830228),
                                                        n.e(27355),
                                                        n.e(953665),
                                                        n.e(406174),
                                                        n.e(126437),
                                                        n.e(268582),
                                                        n.e(41250),
                                                        n.e(606949),
                                                        n.e(146070),
                                                        n.e(590365),
                                                        n.e(989088),
                                                        n.e(817989),
                                                        n.e(693832),
                                                        n.e(952548),
                                                        n.e(577084),
                                                        n.e(826240),
                                                        n.e(455924),
                                                        n.e(294067),
                                                        n.e(523276),
                                                        n.e(77473),
                                                        n.e(679211),
                                                        n.e(159127),
                                                        n.e(837687),
                                                        n.e(28561),
                                                        n.e(324622),
                                                        n.e(812042),
                                                        n.e(547801),
                                                        n.e(795093),
                                                        n.e(963584),
                                                        n.e(446800),
                                                        n.e(729963),
                                                        n.e(896137),
                                                        n.e(186212),
                                                        n.e(830938),
                                                        n.e(356821),
                                                        n.e(993610),
                                                        n.e(332875),
                                                        n.e(538513),
                                                        n.e(121570),
                                                        n.e(906723),
                                                        n.e(830221),
                                                        n.e(920481),
                                                        n.e(692484),
                                                        n.e(919726),
                                                        n.e(617823),
                                                        n.e(571180),
                                                        n.e(509856),
                                                        n.e(325047),
                                                        n.e(622324),
                                                        n.e(359258),
                                                        n.e(357714),
                                                        n.e(363618),
                                                        n.e(644816),
                                                        n.e(928662),
                                                        n.e(50097),
                                                        n.e(143549),
                                                        n.e(334294),
                                                        n.e(427625),
                                                        n.e(154630),
                                                        n.e(860177),
                                                        n.e(284898),
                                                        n.e(2329),
                                                        n.e(784813),
                                                        n.e(831445),
                                                        n.e(630582),
                                                        n.e(235996),
                                                        n.e(677101),
                                                        n.e(628752),
                                                        n.e(51708),
                                                        n.e(975556),
                                                        n.e(33420),
                                                        n.e(439480),
                                                        n.e(94575),
                                                        n.e(521574),
                                                        n.e(209729),
                                                        n.e(800311),
                                                        n.e(374990),
                                                        n.e(474907),
                                                        n.e(778209),
                                                        n.e(24922),
                                                        n.e(678050),
                                                        n.e(294607),
                                                        n.e(168031),
                                                        n.e(99534),
                                                        n.e(320428),
                                                    ]).then(n.bind(n, 719847));
                                                    return (n) =>
                                                        (0, r.jsx)(e, {
                                                            transitionState: n.transitionState,
                                                            onClose: n.onClose,
                                                            appId: t.id,
                                                            guildId: f,
                                                        });
                                                });
                                            },
                                        }),
                                    m
                                        ? (0, r.jsx)(ee.Dr, {
                                              id: "add-app",
                                              label: et.intl.string(et.t.NgXl3C),
                                              action: () => {
                                                  (null == d.customInstallUrl &&
                                                      (0, u.zV)(es.HAw.APP_LAUNCHER_OAUTH2_AUTHORIZE_OPENED, x),
                                                      (0, ez.o)({
                                                          ...d,
                                                          oauth2Callback: (e) => {
                                                              let { location: t } = e;
                                                              null != t &&
                                                                  (0, u.zV)(
                                                                      es.HAw.APP_LAUNCHER_OAUTH2_AUTHORIZE_SUCCEEDED,
                                                                      x,
                                                                  );
                                                          },
                                                          source: "app_launcher_app_details",
                                                      }));
                                              },
                                          })
                                        : null,
                                    g,
                                ],
                            }),
                            (0, r.jsx)(ee.rX, {
                                children:
                                    t instanceof eW.Ay
                                        ? (0, r.jsx)(ee.Dr, {
                                              id: "report-app",
                                              color: "danger",
                                              label: et.intl.string(et.t.jhJzez),
                                              action: () => {
                                                  (0, ew.r3)({
                                                      application: t,
                                                      entrypoint: "app_launcher",
                                                      contextualGuildId: _?.getGuildId() ?? void 0,
                                                      contextualChannelId: _?.id,
                                                  });
                                              },
                                          })
                                        : null,
                            }),
                            (0, r.jsx)(ee.rX, { children: E }),
                        ],
                    });
                },
                align: "right",
                position: "bottom",
                children: (e) =>
                    (0, r.jsx)(T.D, {
                        innerRef: a,
                        ...e,
                        onClick: e.onClick,
                        className: v()(eZ.v, i),
                        "aria-label": et.intl.string(et.t["UKOtz+"]),
                        children: (0, r.jsx)(eO.MoreHorizontalIcon, {
                            size: "sm",
                            color: e_.A.colors.INTERACTIVE_TEXT_ACTIVE,
                        }),
                    }),
            }),
        ],
    });
}
var eJ = n(207851);
function e0(e) {
    let [t, n] = o.useState(void 0);
    return (
        o.useEffect(() => {
            null != e.current && n(getComputedStyle(e.current));
        }, [e]),
        t
    );
}
function e1(e) {
    let { application: t, context: n, name: l, iconURL: i, scrollerRef: s, sectionName: a } = e,
        c = (0, eg.q)((0, eI.Ay)()),
        d = o.useRef(null),
        u = o.useRef(null),
        m = o.useRef(null),
        p = o.useRef(null),
        h = (0, eC.r)(e_.A.colors.BACKGROUND_BASE_LOW).hex(),
        A = (0, ej.Ay)("number" == typeof i ? "" : i, h ?? ""),
        f = o.useMemo(
            () =>
                (0, ey.lZ)({
                    foreground: ex()(A),
                    background: ex()(c ? "#000000" : "#ffffff"),
                    ratio: 5,
                    saturationFactor: 0.6,
                })?.hex() ?? A,
            [A, c],
        ),
        x = e0(d),
        N = e0(u),
        E = o.useCallback(() => {
            let e = s.current,
                t = d.current,
                n = m.current,
                l = p?.current,
                i = parseInt(x?.height ?? ""),
                a = parseInt(N?.height ?? "");
            if (null != e && null != t && null != n && !isNaN(i) && !isNaN(a)) {
                var r;
                let s = e.scrollTop ?? 0,
                    o = 0 !== e.scrollHeight ? e.scrollHeight : a + 20,
                    d = 0 !== e.clientHeight ? e.clientHeight : a + 20,
                    u = a - i,
                    m = (0, eN.clamp)(o - d, u + 1, a + 20),
                    p = u === m ? 1 : (0, eN.clamp)((s - u) / (m - u), 0, 1);
                ((t.style.filter = `brightness(${1 + ((c ? 1.4 : 0.6) - 1) * p})`),
                    (t.style.backgroundColor = `color-mix(in oklab,${A} ${(1 - p) * 100}%, ${f})`),
                    (n.style.opacity = `${0 + +p}`),
                    (n.style.transform = `translateY(${(r = i / 4) + (0 - r) * p}px)`),
                    null != l && (l.style.opacity = `${1 + -1 * p}`));
            }
        }, [f, A, N?.height, c, s, x?.height]);
    return (
        o.useEffect(() => {
            E();
        }, [E, c]),
        o.useEffect(() => {
            let e = s.current;
            function t() {
                E();
            }
            return (
                e?.addEventListener("scroll", t),
                () => {
                    e?.removeEventListener("scroll", t);
                }
            );
        }, [s, E]),
        (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsxs)("div", {
                    className: eJ.Xp,
                    children: [
                        (0, r.jsx)("div", {
                            className: eJ.LO,
                            children: (0, r.jsx)("div", { className: eJ.If, ref: d }),
                        }),
                        (0, r.jsx)("div", { className: eJ.FY, children: (0, r.jsx)(eS, { className: eJ.aY }) }),
                        (0, r.jsx)("div", {
                            className: eJ.VW,
                            children: (0, r.jsx)(O.D, {
                                ref: m,
                                className: eJ.n,
                                variant: "heading-lg/semibold",
                                children: l,
                            }),
                        }),
                    ],
                }),
                (0, I.$B)(t)
                    ? (0, r.jsx)("div", {
                          ref: p,
                          className: eJ.Ch,
                          children: (0, r.jsx)(eQ, { application: t, context: n, className: eJ.aY, sectionName: a }),
                      })
                    : null,
                (0, r.jsx)("div", { ref: u, className: eJ.b8, style: { backgroundColor: A } }),
            ],
        })
    );
}
var e2 = n(34188),
    e8 = n(700623),
    e3 = n(177953),
    e7 = n(825484),
    e9 = n(683071),
    e4 = n(900797),
    e6 = n(847374),
    e5 = n(10716),
    te = n(164636),
    tt = n(150934),
    tn = n(95477),
    tl = n(683438),
    ti = n(909206),
    ts = n(665367);
function ta(e) {
    let { hideSearch: t, className: n } = e,
        {
            activityUrlOverride: l,
            useActivityUrlOverride: i,
            filter: s,
        } = (0, te.cf)(
            [e5.A],
            () => ({
                activityUrlOverride: e5.A.getActivityUrlOverride(),
                useActivityUrlOverride: e5.A.getUseActivityUrlOverride(),
                filter: e5.A.getFilter(),
            }),
            [],
        );
    return (0, r.jsxs)("div", {
        className: v()(ts.kL, n),
        children: [
            (0, r.jsx)(tt.S, { checked: i, onChange: ti.c2, label: et.intl.string(et.t["3TSGuD"]) }),
            i
                ? (0, r.jsx)(tn.k, {
                      label: et.intl.string(et.t["9rnmem"]),
                      disabled: !i,
                      value: l ?? void 0,
                      onChange: ti.ri,
                      placeholder: "https://localhost:3000",
                  })
                : null,
            !0 === t
                ? null
                : (0, r.jsx)("div", {
                      children: (0, r.jsx)(tl.I, {
                          size: "sm",
                          query: s,
                          onChange: ti._9,
                          onClear: function () {
                              ti._9("");
                          },
                      }),
                  }),
        ],
    });
}
var tr = n(361926),
    to = n(25451),
    tc = n(177640),
    td = n(607470),
    tu = n(713804),
    tm = n(396533),
    tp = n(866665),
    th = n(849269),
    tA = n(811024),
    tf = n(782091),
    tx = n(847381),
    tN = n(723702),
    tE = n(698141);
function tg(e) {
    let { context: t, application: n, sectionName: l, primaryEntryPointCommand: i } = e,
        s = o.useId(),
        a = o.useCallback(() => {
            B.k(_.Se.ACTIVITY);
        }, []),
        c = o.useCallback(() => {
            p.A.shouldShowModal() && a();
        }, [a]),
        { submitting: d, wasSubmitting: u } = (0, tE.A)({
            applicationId: n.id,
            context: t,
            launchingComponentId: s,
            onSubmissionComplete: a,
        }),
        [m, h] = o.useState(!1),
        A = (0, th.Hq)({ applicationId: n.id, context: t }),
        f = o.useMemo(() => (0, I.kF)(i.displayName), [i.displayName]),
        {
            onActivityItemSelected: x,
            buttonVariant: N,
            buttonText: E,
        } = (0, q.dn)({
            context: t,
            application: n,
            location: D.Oh.APP_LAUNCHER_APPLICATION_VIEW,
            sectionName: l,
            commandName: f,
            autoDismissOnClick: A === th.o6.LEAVE || (0, to.X)(n),
            launchingComponentId: s,
            submitting: u ?? d,
            onConfirmActivityLaunchChecksAlertOpen: c,
        }),
        { disabled: g, reason: C } = (function (e) {
            let t,
                { context: n, application: l, activityAction: i } = e,
                s = "channel" === n.type ? n.channel : void 0,
                a = (0, tf.et)(s?.id),
                r = !1;
            switch (i) {
                case th.o6.LEAVE:
                    r = !1;
                    break;
                case th.o6.START:
                    null == s
                        ? (r = !1)
                        : s?.isGuildVoice()
                          ? a !== tf.xy.CAN_LAUNCH && (r = !0)
                          : (0, tA.pE)(s) || (r = !0);
                    break;
                case th.o6.JOIN:
                    s?.isGuildVoice() ? (r = a !== tf.xy.CAN_LAUNCH) : (0, tA.pE)(s) || (r = !0);
            }
            if (i !== th.o6.LEAVE) {
                let e = l instanceof eW.Ay ? l.embeddedActivityConfig : l.embedded_activity_config,
                    n = (0, tx.A)((0, tN.R0)());
                r && a === tf.xy.CHANNEL_CONTENT_GATED
                    ? (t = et.intl.string(et.t.pKLV22))
                    : null == e || e.supported_platforms.includes(n)
                      ? s?.isThread() && ((r = !0), (t = et.intl.string(et.t.ddSR3v)))
                      : ((r = !1), (t = et.intl.string(et.t.z2YTgJ)));
            }
            return (r && null == t && (t = et.intl.string(et.t.f41E1g)), { disabled: r, reason: t });
        })({ context: t, application: n, activityAction: A });
    return (0, r.jsx)(tp.m, {
        shouldShow: null != C,
        __unsupportedReactNodeAsText: C,
        children: (0, r.jsx)(R.$, {
            type: "submit",
            size: "md",
            variant: N,
            disabled: g,
            loading: m,
            onClick: () => {
                (h(!0),
                    x(),
                    eF.default.track(es.HAw.APP_DETAIL_PAGE_ENTRY_POINT_COMMAND_BUTTON_CLICKED, {
                        application_id: n.id,
                        button_action: _.F5.USE_APP_COMMAND,
                    }));
            },
            "aria-label": et.intl.formatToPlainString(et.t["XjP/R+"], { buttonText: E, applicationName: n.name }),
            text: E,
        }),
    });
}
var tC = n(273626);
function t_(e) {
    let { applicationId: t, analyticsLocations: n } = e,
        [l, i] = o.useState(!1),
        s = o.useRef(null),
        a = o.useCallback(async () => {
            (eF.default.track(es.HAw.APP_DETAIL_PAGE_ENTRY_POINT_COMMAND_BUTTON_CLICKED, {
                application_id: t,
                button_action: _.F5.OPEN_APP_DM,
            }),
                i(!0));
            try {
                await tC.A.launch({ applicationId: t, analyticsLocations: n });
            } catch (e) {}
            (clearTimeout(s.current), i(!1));
        }, [t, n]);
    return (0, r.jsx)(R.$, {
        type: "submit",
        size: "md",
        variant: "secondary",
        loading: l,
        onClick: a,
        "aria-label": et.intl.string(et.t.AUM8hY),
        text: et.intl.string(et.t.AUM8hY),
    });
}
var tI = n(576917),
    tj = n(165648);
function ty(e) {
    let { context: t, application: n, videoUrl: l, imageCoverUrl: i, sectionName: s, hasCommands: a } = e,
        c = o.useMemo(() => (0, I.u8)(n) ?? "", [n]),
        d = (0, A.bG)([e5.A], () => e5.A.inDevModeForApplication(n.id)),
        { isSlideReady: u } = (0, h.uM)(),
        [m, p] = o.useState(!1);
    o.useEffect(() => {
        u && p(!0);
    }, [u]);
    let f = null != l;
    return (0, r.jsxs)("div", {
        className: tI.kL,
        children: [
            (0, r.jsxs)("div", {
                children: [
                    f
                        ? (0, r.jsxs)("div", {
                              className: tI.j,
                              children: [
                                  m
                                      ? (0, r.jsx)(td.A, {
                                            className: v()(tI.l3, tI.Ki),
                                            loop: !0,
                                            muted: !0,
                                            autoPlay: !0,
                                            src: l,
                                            poster: i,
                                        })
                                      : null,
                                  (0, r.jsx)("img", {
                                      className: tI.l3,
                                      src: i,
                                      "aria-label": et.intl.string(et.t.X4IxWL),
                                  }),
                              ],
                          })
                        : null,
                    (0, r.jsxs)("div", {
                        className: f ? tI.iw : tI.bH,
                        children: [
                            (0, r.jsx)(tP, { application: n }),
                            (0, r.jsx)(tS, { application: n }),
                            c.length > 0 ? (0, r.jsx)(tL, { description: c }) : null,
                            d
                                ? (0, r.jsx)("div", {
                                      className: tI.G,
                                      children: (0, r.jsx)(ta, { hideSearch: !0, className: tI.bz }),
                                  })
                                : null,
                            (0, r.jsx)(tT, {
                                context: t,
                                application: n,
                                sectionName: s,
                                isDeveloperOfThisApp: d,
                                hasCommands: a,
                            }),
                        ],
                    }),
                ],
            }),
            (0, r.jsx)(tv, { application: n }),
        ],
    });
}
function tv(e) {
    let { application: t } = e,
        n = (0, I.K4)(t),
        l = (0, I.ME)(t);
    return n || l
        ? (0, r.jsxs)("div", {
              className: tI.fP,
              children: [
                  n
                      ? (0, r.jsxs)("div", {
                            className: tI.wi,
                            children: [
                                (0, r.jsx)(e2.ShopIcon, { size: "sm", color: e_.A.colors.ICON_MUTED }),
                                (0, r.jsx)(b.E, {
                                    variant: "body-sm/normal",
                                    color: "text-subtle",
                                    children: et.intl.string(et.t["8z5B2U"]),
                                }),
                            ],
                        })
                      : null,
                  l
                      ? (0, r.jsxs)("div", {
                            className: tI.wi,
                            children: [
                                (0, r.jsx)(e8.BillIcon, { size: "sm", color: e_.A.colors.ICON_MUTED }),
                                (0, r.jsx)(b.E, {
                                    variant: "body-sm/normal",
                                    color: "text-subtle",
                                    children: et.intl.string(et.t["5khEk8"]),
                                }),
                            ],
                        })
                      : null,
              ],
          })
        : null;
}
function tP(e) {
    let { application: t } = e,
        n = (0, I.$B)(t) ? t.name : ((0, I.lq)(t) ?? ""),
        l = (0, I.b7)(t);
    return (0, r.jsxs)("div", {
        className: tI.gn,
        children: [
            (0, r.jsx)(O.D, { variant: "heading-xl/semibold", lineClamp: 1, children: n }),
            l
                ? (0, r.jsx)("div", {
                      className: tI.s3,
                      children: (0, r.jsx)(b.E, {
                          variant: "body-xs/medium",
                          color: "text-default",
                          children: et.intl.string(et.t.LO4f0P),
                      }),
                  })
                : null,
        ],
    });
}
function tS(e) {
    let { application: t } = e,
        n = o.useMemo(() => ((0, I.$B)(t) ? (t?.tags ?? []) : []), [t]);
    return (0, I.Z$)(t)
        ? (0, r.jsxs)("div", {
              className: tI.Pc,
              children: [
                  (0, r.jsx)(tb, { application: t }),
                  n.map((e, t) =>
                      (0, r.jsx)(
                          "div",
                          {
                              className: tI.I8,
                              children: (0, r.jsx)(b.E, {
                                  variant: "body-sm/semibold",
                                  color: "interactive-text-default",
                                  children: e,
                              }),
                          },
                          e + t,
                      ),
                  ),
              ],
          })
        : null;
}
function tb(e) {
    let { application: t } = e;
    if (!(0, I.Z$)(t)) return null;
    let n = ((0, I.$B)(t) ? (t instanceof eW.Ay ? t.maxParticipants : t.max_participants) : 0) ?? 0;
    return (0, r.jsxs)("div", {
        className: tI.I8,
        "aria-label": n > 0 ? et.intl.formatToPlainString(et.t["p/YmkR"], { count: n }) : et.intl.string(et.t.s1vQIL),
        children: [
            (0, r.jsx)(e3.GroupIcon, { size: "xs", color: e_.A.colors.INTERACTIVE_TEXT_DEFAULT }),
            (0, r.jsx)(b.E, {
                variant: "body-sm/semibold",
                color: "interactive-text-default",
                children: n > 0 ? `1-${n}` : et.intl.string(et.t.zMNEiF),
            }),
        ],
    });
}
function tT(e) {
    let { context: t, application: n, sectionName: l, hasCommands: i, isDeveloperOfThisApp: s } = e,
        a = (0, tr.E0)(t, n.id),
        c = (0, C.h)(n.id),
        d = c?.bot?.id,
        u = (function (e) {
            let { context: t, application: n, botUserId: l } = e,
                i = (0, tr.Vr)({ context: t, applicationId: n.id, botUserId: l }),
                s = (0, tc.A)("channel" === t.type ? t.channel : void 0);
            return !(0, to.X)(n) && i && null != l && !s;
        })({ context: t, application: n, botUserId: d }),
        { analyticsLocations: p } = (0, m.Ay)();
    return (o.useEffect(() => {
        if (!(0, I.$B)(n) || !(0, I.Z$)(n)) return;
        let e = setTimeout(() => {
            (null == a || null == d) &&
                eF.default.track(es.HAw.APP_LAUNCHER_PEP_BUTTON_NOT_RENDERED, {
                    application_id: n.id,
                    is_primary_entry_point_command_non_null: null != a,
                    is_bot_user_id_non_null: null != d,
                    show_try_it_out_button: u,
                });
        }, 2e3);
        return () => clearTimeout(e);
    }, [n, a, d, u]),
    (0, I.$B)(n) && (0, I.Z$)(n))
        ? null != a && null != d
            ? (0, r.jsxs)(e7.e, {
                  fullWidth: !0,
                  children: [
                      (0, r.jsx)(tg, { context: t, application: n, sectionName: l, primaryEntryPointCommand: a }),
                      u && null != d ? (0, r.jsx)(t_, { applicationId: n.id, analyticsLocations: p }) : null,
                  ],
              })
            : s && !i && (0, I.Z$)(n)
              ? (0, r.jsx)("div", {
                    className: tI.ai,
                    children: (0, r.jsx)(e9.w, {
                        type: "warning",
                        message: et.intl.format(et.t["s/3hjE"], {}),
                        role: "none",
                    }),
                })
              : null
        : null;
}
function tL(e) {
    let { description: t } = e,
        [n, l] = o.useState(!0);
    o.useLayoutEffect(() => l(!1), []);
    let i = o.useMemo(() => (0, tu.parseBioReact)(t), [t]),
        {
            ref: s,
            lineHeight: a,
            lineCount: c,
        } = (function () {
            let e = o.useRef(null),
                [t, n] = o.useState(null),
                [l, i] = o.useState(null);
            return (
                o.useLayoutEffect(() => {
                    let t = e.current;
                    if (null === t || 0 === t.clientHeight) return;
                    let l = parseInt(getComputedStyle(t).lineHeight);
                    isNaN(l) || (n(l), i(Math.floor(t.clientHeight / l)));
                }, []),
                { ref: e, lineHeight: t, lineCount: l }
            );
        })(),
        d = o.useMemo(() => {
            if (null == a || null == c) return { key: 0 };
            let e = a * c;
            return { key: 1, minHeightOverride: Math.min(e, 2 * a), maxHeightOverride: e };
        }, [c, a]),
        { ref: u, isTransitioning: m, onTransitionEnd: p } = (0, tm.A)({ isExpanded: n, ...d }),
        h = n || m;
    return (0, r.jsxs)("div", {
        className: tI.iQ,
        children: [
            (0, r.jsx)("div", {
                ref: u,
                className: tI.ZT,
                onTransitionEnd: p,
                children: (0, r.jsx)(b.E, {
                    ref: s,
                    className: tj.PT,
                    variant: "body-sm/medium",
                    lineClamp: h ? void 0 : 2,
                    style: { maxHeight: h ? void 0 : d.minHeightOverride },
                    children: i,
                }),
            }),
            null != c && c > 2
                ? (0, r.jsxs)(T.D, {
                      className: tI.lP,
                      onClick: () => l((e) => !e),
                      children: [
                          (0, r.jsx)(b.E, {
                              variant: "body-sm/semibold",
                              color: "text-brand",
                              children: h ? et.intl.string(et.t.u4YJ8g) : et.intl.string(et.t["N/tajD"]),
                          }),
                          h
                              ? (0, r.jsx)(e4.ChevronSmallUpIcon, { size: "sm", color: e_.A.colors.TEXT_BRAND })
                              : (0, r.jsx)(e6.ChevronSmallDownIcon, { size: "sm", color: e_.A.colors.TEXT_BRAND }),
                      ],
                  })
                : null,
        ],
    });
}
var tR = n(8378),
    tO = n(291071);
function tk(e) {
    let { context: t, application: n, sectionName: l } = e,
        i = "channel" === t.type ? t.channel : void 0,
        s = (0, A.bG)([p.A], () => p.A.entrypoint()),
        a = (0, C.h)(n.id === ea.Ik.BUILT_IN ? null : n.id) ?? n,
        c = (0, I.Z$)(a),
        d = o.useRef(null),
        [u, m] = o.useState(!1),
        { iconURL: h, name: N } = o.useMemo(() => (0, I.X2)(a, { fakeAppIconURL: tO, size: 84 }), [a]),
        E = (0, g.A4)(!0, !0),
        y = (0, g.ON)(i?.guild_id, !0),
        v = o.useMemo(() => (0, g.Sx)(t, a.id), [E, y, t, a.id]),
        P = !v.isGuildInstalled && !v.isUserInstalled;
    return (
        o.useEffect(() => {
            P && g.Ay.queryInstallOnDemandApp(a.id, i?.id);
        }, [a.id, i?.id, P]),
        (0, r.jsxs)(f.d_, {
            className: tR.k,
            fade: !0,
            ref: d,
            role: "region",
            "aria-label": et.intl.formatToPlainString(et.t["4OP4Uk"], { applicationName: N }),
            children: [
                (0, r.jsx)(e1, { application: a, context: t, name: N, iconURL: h, scrollerRef: d, sectionName: l }),
                null != h && (0, r.jsx)(j.A, { src: h, className: tR.Z }),
                (0, r.jsx)(x.h, { size: 54 }),
                (0, r.jsx)(c ? tM : ty, { context: t, application: a, sectionName: l, hasCommands: u }),
                s === _.s4.TEXT
                    ? (0, r.jsx)(eA, {
                          context: t,
                          application: a,
                          sectionName: l,
                          installOnDemand: P,
                          setHasCommands: m,
                      })
                    : null,
            ],
        })
    );
}
function tM(e) {
    let { context: t, application: n, sectionName: l, hasCommands: i } = e,
        s = (0, E.A)({ applicationId: n.id, size: 2048, names: ["embedded_cover"], format: "webp" }),
        a = (0, I.Cx)(n),
        o =
            null != a && null != a.activity_preview_video_asset_id
                ? (0, N.A)(n.id, a.activity_preview_video_asset_id)
                : null;
    return (0, r.jsx)(ty, {
        context: t,
        application: n,
        imageCoverUrl: s.url,
        videoUrl: o,
        sectionName: l,
        hasCommands: i,
    });
}
(n(321073), n(938796));
var tU = n(724002),
    tH =
        (((l = {})[(l.APPENDS_REMAINING_ACTIVITIES = 1)] = "APPENDS_REMAINING_ACTIVITIES"),
        (l[(l.DEFAULT = 0)] = "DEFAULT"),
        l),
    tD =
        (((i = {})[(i.PROMOTED = 1)] = "PROMOTED"),
        (i[(i.SKIPS_APPLICATION_DISCOVERABILITY_VALIDATION = 2)] = "SKIPS_APPLICATION_DISCOVERABILITY_VALIDATION"),
        (i[(i.DEFAULT = 0)] = "DEFAULT"),
        i),
    tw = n(287174),
    tW = n(487899),
    tV = n(239314),
    tB = n(665260),
    tF = n(795816),
    tG = n(445672),
    tz = n(994428),
    t$ = n(578983),
    tX = n(170148);
function tK() {
    let e = (0, tX.z)(),
        t = eK.Q_.getSetting(),
        n = (0, A.bG)([e5.A], () => e5.A.getFetchState(), []);
    return (
        o.useEffect(() => {
            e && t && n === e5.$.INITIALIZED && (0, t$.S)();
        }, [e, n, t]),
        null
    );
}
var tY = n(976860),
    tq = n(89310),
    tZ = n(751841),
    tQ = n(381991),
    tJ = n(499466),
    t0 = n(152367);
function t1(e) {
    let { text: t, variant: n = "expressive", size: l = "sm", onClick: i } = e;
    return (0, r.jsx)(R.$, { variant: n, icon: t0.MagicWandIcon, size: l, text: t, onClick: i });
}
var t2 = n(258576);
function t8(e) {
    let { guildId: t, location: n, size: l, closeSurface: i } = e,
        s = (function (e, t) {
            let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
                l = (0, tJ.m0)({ guildId: e ?? void 0, location: t }),
                i = (0, tJ.TW)(t, { autoTrackExposure: !1 });
            return n && (null != e ? l : i);
        })(t, n),
        a = o.useCallback(() => {
            i(() => {
                ((0, tq.f)(), null != t ? (0, tY.pX)((0, tZ.EB)(t)) : (0, tQ.A)(null));
            });
        }, [i, t]);
    return s
        ? (0, r.jsx)(t1, { text: et.intl.string(t2.default.ewjRj6), variant: "secondary", size: l, onClick: a })
        : null;
}
var t3 = n(111042),
    t7 = n(684249),
    t9 = n(111162),
    t4 = n(403362),
    t6 = n(179771),
    t5 = n(168186),
    ne = n(594061),
    nt = n(661191),
    nn = n(630248),
    nl = n(355097);
function ni(e, t) {
    o.useEffect(() => {
        ne.bW.loadIfUncached(nl.oD.FRECENCY_AND_FAVORITES_SETTINGS);
    }, []);
    let n = (0, A.bG)([nn.A], () => nn.A.getApplicationFrecencyWithoutLoadingLatest()),
        l = o.useMemo(
            () =>
                null == t || 0 === t.length
                    ? e
                    : e.map((e) => ({ ...e, isUserApp: t?.some((t) => t.application.id === e.id) ?? !1 })),
            [e, t],
        ),
        i = o.useMemo(() => t?.filter((t) => !e.some((e) => e.id === t.application.id)), [e, t]),
        s = o.useMemo(() => {
            (i?.forEach((e) => {
                let t = nt.default.extractTimestamp(e.id);
                null == n.getEntry(e.application.id) && n.track(e.application.id, { timestamp: t });
            }),
                n.compute());
            let e = i?.map((e) => (0, t5.bq)(e.application, !0)) ?? [],
                t = [...l];
            return (
                t.push(...e),
                t.sort((e, t) => {
                    let l = (n.getScore(t.id) ?? 0) - (n.getScore(e.id) ?? 0);
                    return 0 !== l ? l : e.name.localeCompare(t.name);
                }),
                t
            );
        }, [l, n, i]);
    return o.useMemo(() => {
        let e, i;
        (t?.forEach((t) => {
            let n = nt.default.extractTimestamp(t.id);
            (null == i || n > i) && ((e = t), (i = n));
        }),
            l.forEach((t) => {
                let l = Math.max(...(n.getEntry(t.id)?.recentUses ?? []));
                (null == i || l > i) && ((e = t), (i = l));
            }));
        let a = e?.application?.id ?? "",
            r = s.filter((e) => e.id === a),
            o = s.filter((e) => e.id !== a);
        return [...r, ...o];
    }, [s, l, n, t]);
}
var ns = n(785728),
    na = n(712440),
    nr = n(733110),
    no = n(73153);
let nc = 10 * K.A.Millis.MINUTE,
    nd = { lastUsedCommandId: null, lastUsedTimeMs: null };
class nu extends A.Ay.PersistedStore {
    static displayName = "AppLauncherLastUsedCommandStore";
    static persistKey = "AppLauncherLastUsedCommandStore";
    initialize(e) {
        null != e && ((nd.lastUsedCommandId = e.lastUsedCommandId), (nd.lastUsedTimeMs = e.lastUsedTimeMs));
    }
    getState() {
        return nd;
    }
    getLastUsedCommandId() {
        let e = Date.now();
        return null == nd.lastUsedTimeMs || null == nd.lastUsedCommandId
            ? null
            : (e > nd.lastUsedTimeMs + nc && ((nd.lastUsedCommandId = null), (nd.lastUsedTimeMs = null)),
              nd.lastUsedCommandId);
    }
}
new nu(no.h, {
    APPLICATION_COMMAND_USED: function (e) {
        let { command: t } = e;
        ((nd.lastUsedCommandId = t.id), (nd.lastUsedTimeMs = Date.now()));
    },
});
var nm = n(487887);
let np = { commandTypes: [k.kc.CHAT, k.kc.PRIMARY_ENTRY_POINT] },
    nh = { placeholderCount: 0, limit: 10, includeFrecency: !0 };
var nA = n(12115);
function nf() {
    return eK.Q_.useSetting();
}
var nx = n(696292),
    nN = n(136722),
    nE = n(805251),
    ng = n(289873),
    nC = n(475743),
    n_ = n(933958),
    nI = n(205184),
    nj = n(994500),
    ny = n(881343),
    nv = n(697675),
    nP = n(587895),
    nS = n(20015),
    nb = n(522265),
    nT = n(104299),
    nL = n(91242),
    nR = n(977445),
    nO = n(932413),
    nk = n(953727);
function nM(e) {
    let { width: t = 24, height: n = 24, color: l = "currentColor", foreground: i, ...s } = e;
    return (0, r.jsx)("svg", {
        ...(0, nk.A)(s),
        width: t,
        height: n,
        viewBox: "0 0 24 24",
        fill: "none",
        children: (0, r.jsx)("path", {
            d: "M7.39344 5.33333L5.33333 7.39344V16.6065L7.39348 18.6667H16.6065L18.6667 16.6065V7.39344L16.6065 5.33333H7.39344ZM11.0485 15.6879H9.20459C9.20459 14.1627 7.96392 12.922 6.43868 12.922V11.078C7.96392 11.078 9.20459 9.83735 9.20459 8.31211H11.0485C11.0485 9.82534 10.3057 11.159 9.17607 12C10.3057 12.8411 11.0485 14.1747 11.0485 15.6879ZM17.5556 12.922C16.0304 12.922 14.7896 14.1627 14.7896 15.6879H12.9457C12.9457 14.1747 13.6885 12.8411 14.8181 12C13.6885 11.159 12.9457 9.82534 12.9457 8.31211H14.7896C14.7896 9.83735 16.0304 11.078 17.5556 11.078V12.922Z",
            fill: l,
            className: i,
        }),
    });
}
var nU = n(486020),
    nH = n(786115),
    nD = n(838541),
    nw = n(534687),
    nW = n(3697);
function nV(e) {
    let t = (0, A.bG)([nP.A], () => nP.A.getApplication(e.id)?.conjureProjectId);
    return (0, I.$B)(e) && (0, I.vW)(e, t) ? e : null;
}
var nB =
    (((s = {}).ICON = "icon"),
    (s.ROW = "row"),
    (s.NO_BANNER = "no_banner"),
    (s.MEDIUM_BANNER = "medium_banner"),
    (s.LARGE_BANNER = "large_banner"),
    s);
function nF(e) {
    let {
            application: t,
            look: n = "large_banner",
            onClick: l,
            imageStyle: i,
            enableVideoBanner: s = !0,
            children: a,
            sectionName: o,
            resultsPosition: c,
            sectionOverallPosition: d,
            tracksImpression: u = !0,
            disabled: m = !1,
            overrideImageUrl: p,
            showsPromoted: h,
        } = e,
        A = (0, nC.Ay)(m) ?? m;
    return (0, r.jsx)(nG, {
        application: t,
        onClick: l,
        sectionName: o,
        resultsPosition: c,
        disabled: m,
        tracksImpression: u,
        look: n,
        sectionOverallPosition: d,
        children: (0, r.jsx)(nO.A, {
            applicationId: t.id,
            questContent: nx.u.APP_LAUNCHER,
            children: (e) =>
                (0, r.jsx)("div", {
                    ref: e,
                    children:
                        "icon" === n
                            ? (0, r.jsx)(nz, { application: t, imageStyle: i, children: a })
                            : (0, r.jsx)(n$, {
                                  application: t,
                                  look: n,
                                  imageStyle: i,
                                  enableVideoBanner: s,
                                  disableBannerFadeIn: A !== m,
                                  overrideImageUrl: p,
                                  showsPromoted: h,
                                  children: a,
                              }),
                }),
        }),
    });
}
function nG(e) {
    let {
            application: t,
            onClick: n,
            children: l,
            sectionName: i,
            resultsPosition: s,
            sectionOverallPosition: a,
            tracksImpression: c,
            disabled: d,
            containerStyle: u,
            look: m,
        } = e,
        p = o.useCallback(
            (e) => {
                if ((0, I.$B)(t)) {
                    let n = t instanceof eW.Ay ? t : eW.Ay.createFromServer(t);
                    (0, e$.jA)(e, (e) => (0, r.jsx)(eq, { application: n, ...e }));
                }
            },
            [t],
        ),
        { name: h, description: A } = o.useMemo(() => (0, I.X2)(t, { fakeAppIconURL: tO }), [t]),
        { trackItemImpressionRef: f } = (0, nH.A)({
            applicationId: t.id,
            applicationFlags: (0, I.$B)(t) ? nN.pG(32, (0, nS.K)(t)) : void 0,
            sectionName: i,
            sectionPosition: s,
            sectionOverallPosition: a,
            promotionalLabel: (0, I.Ii)(t),
        }),
        x = o.useMemo(() => {
            let e = d ? nw.Qz : nw.kL;
            return v()(e, { [nw.uS]: "row" !== m, [nw.qd]: "row" === m, [nw.oI]: "icon" === m }, u);
        }, [u, d, m]);
    return d
        ? (0, r.jsx)("div", { ref: c ? f : void 0, className: x, children: l })
        : (0, r.jsx)(T.D, {
              innerRef: c ? f : void 0,
              className: x,
              onClick: n,
              onContextMenu: p,
              "aria-label": et.intl.formatToPlainString(et.t["zLhr9+"], {
                  applicationName: h,
                  applicationDescription: A,
              }),
              children: (0, r.jsx)(L.M, { children: l }),
          });
}
function nz(e) {
    let { application: t, imageStyle: n, children: l } = e,
        { name: i, iconURL: s } = o.useMemo(() => (0, I.X2)(t, { fakeAppIconURL: tO }), [t]),
        a = nV(t);
    return (0, r.jsx)(tp.m, {
        __unsupportedReactNodeAsText: i,
        children: (0, r.jsxs)("div", {
            className: v()(nw.zc, n),
            children: [
                null != a
                    ? (0, r.jsx)(nT.A, {
                          applicationId: a.id,
                          name: a.name,
                          glyphSize: (0, nb.w)(48).glyphSize,
                          className: v()(nw.oI, nw.S1),
                      })
                    : (0, r.jsx)(j.A, { src: s, className: nw.oI, "aria-hidden": !0, rendersPlaceholder: !0 }),
                l,
            ],
        }),
    });
}
function n$(e) {
    let {
            application: t,
            look: n,
            imageStyle: l,
            enableVideoBanner: i,
            disableBannerFadeIn: s,
            children: a,
            overrideImageUrl: c,
            showsPromoted: d,
        } = e,
        { iconURL: u, name: m, description: p } = o.useMemo(() => (0, I.X2)(t, { fakeAppIconURL: tO }), [t]),
        h = nV(t),
        A = o.useMemo(() => (null == p ? null : (0, q.SD)(p)), [p]),
        f = (0, ej.Ay)(u, ""),
        [x, N] = o.useState(!1),
        E = o.useCallback(() => {
            !0 === i && N(!0);
        }, [i]),
        g = d || (0, I.NO)(t),
        C = "large_banner" === n || "medium_banner" === n,
        _ = o.useCallback(() => N(!1), []),
        y = (0, nR.uS)(t.id),
        P = (0, I.fl)(t);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            C
                ? (0, r.jsxs)("div", {
                      onMouseEnter: E,
                      onFocus: E,
                      onMouseLeave: _,
                      onBlur: _,
                      className: v()(nw.zK, { [nw.i2]: "medium_banner" === n, [nw.ir]: "large_banner" === n }),
                      children: [
                          (0, r.jsx)("span", {
                              className: l,
                              children: (0, r.jsx)(nY, {
                                  application: t,
                                  fallbackColor: f,
                                  showVideo: x,
                                  disableFadeIn: s,
                                  overrideImageUrl: c,
                              }),
                          }),
                          y || g || P !== k.Hr.NONE
                              ? (0, r.jsxs)("div", {
                                    className: nw.YN,
                                    children: [
                                        g &&
                                            (0, r.jsx)(nE.E, {
                                                type: { text: et.intl.string(et.t["/eVltv"]) },
                                                variant: "expressive",
                                            }),
                                        y && (0, r.jsx)(nX, {}),
                                        P !== k.Hr.NONE && (0, r.jsx)(nv.A, { labelType: P }),
                                    ],
                                })
                              : null,
                          (0, r.jsx)("div", { className: nw.Re, children: a }),
                      ],
                  })
                : null,
            (0, r.jsxs)("div", {
                className: v()(nw.TD, { [nw.Ne]: "row" === n }),
                children: [
                    null != h
                        ? (0, r.jsx)(nT.A, {
                              applicationId: h.id,
                              name: h.name,
                              glyphSize: (0, nb.w)("row" === n ? 40 : 38).glyphSize,
                              className: v()(nw.Kk, nw.S1, { [nw.aL]: "row" === n }),
                          })
                        : (0, r.jsx)(j.A, {
                              src: u,
                              className: v()(nw.Kk, { [nw.aL]: "row" === n }),
                              "aria-hidden": !0,
                              rendersPlaceholder: !0,
                          }),
                    (0, r.jsxs)("div", {
                        className: nw.eV,
                        children: [
                            (0, r.jsxs)("div", {
                                className: nw.mD,
                                children: [
                                    (0, r.jsx)(O.D, {
                                        variant: "heading-sm/semibold",
                                        color: "text-strong",
                                        lineClamp: 1,
                                        children: m,
                                    }),
                                    !C && g
                                        ? (0, r.jsx)(nE.E, {
                                              type: { text: et.intl.string(et.t["/eVltv"]) },
                                              variant: "expressive",
                                          })
                                        : null,
                                    (0, r.jsx)(nK, { application: t }),
                                ],
                            }),
                            (0, r.jsx)(b.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                lineClamp: 1,
                                children: A,
                            }),
                        ],
                    }),
                    "row" === n ? (0, r.jsx)("div", { className: nw.ek }) : null,
                ],
            }),
        ],
    });
}
function nX() {
    return (0, r.jsx)(tp.m, {
        text: et.intl.string(et.t.CfTySQ),
        children: (0, r.jsx)("div", { className: nw.hh, children: (0, r.jsx)(nM, { className: nw.bB }) }),
    });
}
function nK(e) {
    let { application: t } = e,
        n = eB.default.getCurrentUser();
    if (!n?.isStaff() && !n?.isStaffPersonal()) return null;
    let l = (0, I.Cx)(t);
    if (null == l || !(0, I.$B)(t)) return null;
    let i = (0, th.l$)(t, l);
    return null == i
        ? null
        : (0, r.jsx)(tp.m, {
              __unsupportedReactNodeAsText: i,
              children: (0, r.jsx)("img", { className: nw.io, alt: i, src: nW }),
          });
}
function nY(e) {
    let { application: t, fallbackColor: n, showVideo: l, disableFadeIn: i, overrideImageUrl: s } = e;
    if (null != s)
        return (0, r.jsx)("img", { src: s, alt: (0, I.$B)(t) ? t.name : "", className: v()(nw._e, { [nw.cG]: i }) });
    if ((0, I.$B)(t)) {
        if ((0, I.Z$)(t)) return (0, r.jsx)(nq, { application: t, showVideo: l, disableFadeIn: i });
        if (null != t.bot) return (0, r.jsx)(nZ, { bot: t.bot, fallbackColor: n, disableFadeIn: i });
    }
    return (0, r.jsx)(nQ, { fallbackColor: n, disableFadeIn: i });
}
function nq(e) {
    let { application: t, showVideo: n, disableFadeIn: l } = e,
        i = (0, E.A)({ applicationId: t.id, size: 600, names: ["embedded_cover"], format: "webp" }),
        s = o.useMemo(() => {
            let e = (0, I.Cx)(t);
            return null != e && null != e.activity_preview_video_asset_id
                ? (0, N.A)(t.id, e.activity_preview_video_asset_id)
                : null;
        }, [t]),
        [a, c] = o.useState(n);
    o.useEffect(() => {
        n && c(!0);
    }, [n]);
    let d = v()(nw._e, { [nw.cG]: l });
    return (0, r.jsxs)(r.Fragment, {
        children: [
            null != s && a
                ? (0, r.jsx)("div", {
                      className: nw.SF,
                      children: (0, r.jsx)("div", {
                          className: v()(nw.T0, { [nw.Q]: !n }),
                          onAnimationEnd: () => (n ? null : c(!1)),
                          children: (0, r.jsx)(td.A, {
                              src: s,
                              mediaLayoutType: nD.d.MOSAIC,
                              loop: !0,
                              autoPlay: !0,
                              muted: !0,
                          }),
                      }),
                  })
                : null,
            (0, r.jsx)(ny.A, {
                imageBackground: i,
                applicationName: t.name,
                imageClassName: d,
                imageNotFoundClassName: d,
            }),
        ],
    });
}
function nZ(e) {
    let { bot: t, fallbackColor: n, disableFadeIn: l } = e,
        i = (0, A.bG)([M.Ay], () => M.Ay.useReducedMotion),
        s = (0, nU.z)({ id: t.id, banner: t.banner, canAnimate: !i, size: 600 });
    return null == s
        ? (0, r.jsx)(nQ, { fallbackColor: n, disableFadeIn: l })
        : (0, r.jsx)("img", { src: s, alt: "", className: v()(nw._e, { [nw.cG]: l }) });
}
function nQ(e) {
    let { fallbackColor: t, disableFadeIn: n } = e;
    return (0, r.jsx)("div", { className: v()(nw._e, { [nw.cG]: n }), style: { backgroundColor: t } });
}
function nJ(e) {
    let { application: t, sectionName: n, resultsPosition: l, query: i, installOnDemand: s, location: a } = e,
        { pushHistory: r } = (0, h.uM)(),
        { friends: c } = (function (e) {
            let t = (0, nI.s)(e.id),
                n = (0, A.cf)([eB.default, nj.A], () => {
                    let e = {};
                    for (let n of t.values()) {
                        let t = eB.default.getUser(n.author_id),
                            l = nj.A.isFriend(n.author_id);
                        null != t && l && (e[t.id] = n.id);
                    }
                    return e;
                }),
                [l, i] = o.useState([]);
            return (
                o.useEffect(() => {
                    let e = eE().sortBy(Object.entries(n), (e) => {
                        let [t, n] = e;
                        return -nt.default.extractTimestamp(n);
                    });
                    i(
                        eE()
                            .map(e, (e) => {
                                let [t, n] = e;
                                return eB.default.getUser(t);
                            })
                            .filter((e) => null != e),
                    );
                }, [n]),
                { friends: l, friendsLastPlayed: n }
            );
        })(t);
    return {
        onClickAppCard: o.useCallback(
            (e) => {
                (e.stopPropagation(),
                    (0, u.zV)(es.HAw.APPLICATION_COMMAND_SECTION_SELECTED, {
                        application_id: t.id,
                        section_name: n,
                        search_results_position: l,
                        source: p.A.entrypoint(),
                        promotional_label: (0, I.Ii)(t),
                        location: a,
                        query: i,
                        num_friends_who_play: c.length,
                    }),
                    r({ type: h.Wy.APPLICATION, application: t, installOnDemand: s, sectionName: n }));
            },
            [t, s, a, r, i, l, n, c],
        ),
    };
}
function n0(e) {
    let { onClickAppCard: t } = nJ(e);
    return (0, r.jsx)(nF, { ...e, onClick: t });
}
function n1(e) {
    let {
        context: t,
        application: n,
        location: l,
        sectionName: i,
        isOneClickCTA: s,
        fetchesApplication: a = !0,
        ...c
    } = e;
    if (!(0, I.$B)(n)) throw Error("PerformActivityActionAppCard was passed the Built-in App, which is not supported.");
    let d = o.useId(),
        [u, m, p] = (0, A.yK)([n_.Ay, nL.A], () => {
            let e = nL.A.getMainFrame();
            return [
                n_.Ay.isLaunchingActivity(),
                n_.Ay.getLaunchState(n.id, "channel" === t.type ? t.channel.id : void 0),
                e?.state === "loading" && e.applicationId === n.id,
            ];
        }),
        h = (null != m && m.isLaunching && m.componentId === d) || p,
        {
            onActivityItemSelected: f,
            activityAction: x,
            buttonVariant: N,
            buttonText: E,
        } = (0, q.dn)({
            context: t,
            application: n,
            location: l,
            sectionName: i,
            launchingComponentId: d,
            fetchesApplication: a,
        });
    return x === th.o6.START || x === th.o6.JOIN
        ? s
            ? (0, r.jsx)(nF, {
                  ...c,
                  sectionName: i,
                  application: n,
                  onClick: f,
                  disabled: u || p,
                  enableVideoBanner: !h,
                  children: h ? (0, r.jsx)(ng.y, { type: ng.y.Type.PULSING_ELLIPSIS, className: nw.u1 }) : null,
              })
            : (0, r.jsx)(n0, { ...c, context: t, sectionName: i, application: n, location: l })
        : (0, r.jsx)(nF, {
              ...c,
              sectionName: i,
              application: n,
              onClick: (e) => {
                  e.stopPropagation();
              },
              imageStyle: nw.TO,
              enableVideoBanner: !1,
              disabled: !0,
              children: (0, r.jsx)("div", {
                  className: nw.BC,
                  children: (0, r.jsx)(R.$, {
                      type: "submit",
                      size: "md",
                      variant: N,
                      disabled: u || p,
                      onClick: f,
                      "aria-label": et.intl.formatToPlainString(et.t["XjP/R+"], {
                          buttonText: E,
                          applicationName: n.name,
                      }),
                      loading: h,
                      text: E,
                  }),
              }),
          });
}
function n2(e) {
    let { look: t = nB.LARGE_BANNER } = e,
        n = (0, A.bG)([M.Ay], () => M.Ay.useReducedMotion),
        { styleLarge: l, styleSmall: i } = o.useMemo(
            () => ({
                styleLarge: { width: `${10 + 50 * Math.random()}%` },
                styleSmall: { width: `${30 + 60 * Math.random()}%` },
            }),
            [],
        );
    return (0, r.jsxs)("div", {
        className: v()(er.kL, er.NX, { [er.cb]: n, [er.uS]: t !== nB.ROW, [er.qd]: t === nB.ROW }),
        children: [
            (0, r.jsx)("div", {
                className: v()(er._e, { [er.i2]: t === nB.MEDIUM_BANNER, [er.ir]: t === nB.LARGE_BANNER }),
            }),
            (0, r.jsxs)("div", {
                className: v()(er.TD, { [er.Ne]: t === nB.ROW }),
                children: [
                    (0, r.jsx)("div", { className: v()(er.Pz, { [er.Lu]: t === nB.ROW }) }),
                    (0, r.jsxs)("div", {
                        className: er.FS,
                        children: [
                            (0, r.jsx)("div", {
                                className: er.jC,
                                style: l,
                                children: (0, r.jsx)(O.D, {
                                    className: er.R,
                                    variant: "heading-sm/semibold",
                                    color: "text-strong",
                                    lineClamp: 1,
                                    children: "_",
                                }),
                            }),
                            (0, r.jsx)("div", {
                                className: er.jC,
                                style: i,
                                children: (0, r.jsx)(b.E, {
                                    className: er.R,
                                    variant: "body-sm/normal",
                                    color: "text-subtle",
                                    lineClamp: 1,
                                    children: "_",
                                }),
                            }),
                        ],
                    }),
                    t === nB.ROW && (0, r.jsx)("div", { className: er.ek }),
                ],
            }),
        ],
    });
}
var n8 = n(902527),
    n3 = n(765178),
    n7 = n(889970);
function n9(e) {
    let { searchQuery: t, textContent: n, type: l } = e;
    return (
        (0, q.Ch)(l, t),
        o.useEffect(() => {
            n3.O.announce(n, "polite");
        }, [n]),
        (0, r.jsx)("div", {
            className: n7.y,
            children: (0, r.jsx)(b.E, { variant: "body-md/medium", color: "text-muted", children: n }),
        })
    );
}
var n4 = n(286904),
    n6 = (((a = n6 || {})[(a.VIEW_MORE = 0)] = "VIEW_MORE"), (a[(a.VIEW_LESS = 1)] = "VIEW_LESS"), a);
function n5(e) {
    let { title: t, buttonType: n, onClickViewButton: l } = e;
    return (0, r.jsxs)("div", {
        className: n4.wx,
        children: [
            (0, r.jsx)(b.E, { variant: "body-md/medium", color: "text-strong", children: t }),
            null != n &&
                null != l &&
                (0, r.jsx)(T.D, {
                    className: n4.Vc,
                    onClick: l,
                    "aria-label": et.intl.formatToPlainString(et.t["bj/2kV"], { title: t }),
                    children: (0, r.jsx)(b.E, {
                        variant: "body-md/medium",
                        color: "text-brand",
                        children: 0 === n ? et.intl.format(et.t.gVw57p, {}) : et.intl.string(et.t.nPGLFQ),
                    }),
                }),
        ],
    });
}
((n5.buttonTypes = n6),
    (n5.Loading = function () {
        let e = o.useMemo(() => ({ width: `${10 + 20 * Math.random()}%` }), []);
        return (0, r.jsx)("div", {
            className: n4.uH,
            style: e,
            children: (0, r.jsx)(b.E, {
                className: n4.R,
                variant: "body-md/medium",
                color: "text-strong",
                children: "_",
            }),
        });
    }));
var le = n(984516),
    lt = n(935573),
    ln = n(651753),
    ll = n(485845),
    li = n(994369),
    ls = n(240591),
    la = n(46477);
function lr(e, t) {
    var n, l;
    let i = t.limit ?? 1 / 0,
        s = ((n = e), (l = t.filterPredicates ?? []), n.filter((e) => l.every((t) => t(e))));
    return (function (e, t, n) {
        let l = [];
        for (let i of e) {
            let e = (function (e, t) {
                return e.sort((e, n) => {
                    for (let l of t) {
                        let t = l(e, n);
                        if (0 !== t) return t;
                    }
                    return 0;
                });
            })(i, t);
            if ((l.push(...e), l.length >= n)) break;
        }
        return l;
    })(
        null != t.bucketPredicates && t.bucketPredicates.length > 0
            ? i >= s.length
                ? (function (e, t) {
                      let n = Array(t.length)
                          .fill(null)
                          .map(() => []);
                      for (let l of e)
                          for (let e = 0; e < t.length; e++)
                              if (t[e](l)) {
                                  n[e].push(l);
                                  break;
                              }
                      return n;
                  })(s, t.bucketPredicates ?? [])
                : (function (e, t, n) {
                      let l = [],
                          i = e;
                      for (let e of t) {
                          let t = [],
                              s = [];
                          for (let n of i) e(n) ? s.push(n) : t.push(n);
                          if ((l.push(s), (i = t), l.reduce((e, t) => t.length + e, 0) >= n)) break;
                      }
                      return l;
                  })(s, t.bucketPredicates ?? [], i)
            : [s],
        t.sortComparers ?? [],
        i,
    ).slice(0, i);
}
function lo(e, t) {
    let n = nn.A.getScoreWithoutLoadingLatest(e.id);
    return nn.A.getScoreWithoutLoadingLatest(t.id) - n;
}
function lc(e, t) {
    let n = (0, I.lq)(e),
        l = (0, I.lq)(t);
    return (0, g.RF)(n, l);
}
function ld(e, t) {
    return (0, g.RF)(e.displayName, t.displayName);
}
n(827669);
var lu = n(613412),
    lm = n(139286),
    lp = n(520117);
function lh(e) {
    let { applicationId: t, commandId: n, searchResultsPosition: l, query: i } = e,
        s = (0, A.bG)([p.A], () => p.A.entrypoint());
    return {
        trackSearchResultsItemImpressionRef: (0, lp.A)({
            onVisible: function () {
                (0, lm.x)({
                    type: lu.ImpressionTypes.VIEW,
                    name: lu.ImpressionNames.APP_LAUNCHER_SEARCH_RESULTS_ITEM,
                    properties: { application_id: t, command_id: n, search_results_position: l, query: i, source: s },
                });
            },
            threshold: 1,
        }),
    };
}
var lA = n(516029);
function lf(e) {
    let { command: t, application: n, onClick: l, query: i, searchResultsPosition: s } = e,
        a = o.useCallback(
            (e) => {
                if ((0, I.$B)(n)) {
                    let t = n instanceof eW.Ay ? n : eW.Ay.createFromServer(n);
                    (0, e$.jA)(e, (e) => (0, r.jsx)(eq, { application: t, ...e }));
                }
            },
            [n],
        ),
        { iconURL: c, name: d, description: u } = o.useMemo(() => (0, I.X2)(n, { fakeAppIconURL: tO }), [n]),
        m = o.useMemo(() => {
            let e = t?.displayDescription ?? u;
            return null == e ? null : (0, q.SD)(e, void 0);
        }, [u, t?.displayDescription]),
        { trackSearchResultsItemImpressionRef: p } = lh({
            applicationId: n.id,
            commandId: t?.id,
            query: i,
            searchResultsPosition: s,
        });
    return (0, r.jsx)(T.D, {
        className: lA.vk,
        innerRef: (e) => {
            p.current = e;
        },
        onClick: l,
        onContextMenu: a,
        children: (0, r.jsxs)(L.M, {
            className: lA.ao,
            children: [
                (0, r.jsx)(j.A, { src: c, className: lA.Kk, "aria-hidden": !0, rendersPlaceholder: !0 }),
                (0, r.jsxs)("div", {
                    className: lA.Jn,
                    children: [
                        (0, r.jsx)(O.D, {
                            variant: "heading-sm/semibold",
                            color: "text-strong",
                            lineClamp: 1,
                            children: t?.displayName ?? d,
                        }),
                        (0, r.jsx)(b.E, { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, children: m }),
                    ],
                }),
                null != t
                    ? (0, r.jsx)(b.E, {
                          className: lA.Pn,
                          variant: "body-sm/normal",
                          color: "text-subtle",
                          children: d,
                      })
                    : null,
                (0, r.jsx)("div", { className: lA.V1 }),
            ],
        }),
    });
}
var lx = n(863561);
function lN() {
    let e = (0, A.bG)([M.Ay], () => M.Ay.useReducedMotion),
        { styleLarge: t, styleSmall: n } = o.useMemo(
            () => ({
                styleLarge: { width: `${10 + 50 * Math.random()}%` },
                styleSmall: { width: `${30 + 60 * Math.random()}%` },
            }),
            [],
        );
    return (0, r.jsxs)("div", {
        className: v()(lx.kL, { [lx.cb]: e }),
        children: [
            (0, r.jsx)("div", { className: lx.Pz }),
            (0, r.jsxs)("div", {
                className: lx.FS,
                children: [
                    (0, r.jsx)("div", {
                        className: lx.jC,
                        style: t,
                        children: (0, r.jsx)(O.D, {
                            className: lx.R,
                            variant: "heading-sm/semibold",
                            color: "text-strong",
                            lineClamp: 1,
                            children: "_",
                        }),
                    }),
                    (0, r.jsx)("div", {
                        className: lx.jC,
                        style: n,
                        children: (0, r.jsx)(b.E, {
                            className: lx.R,
                            variant: "body-sm/normal",
                            color: "text-subtle",
                            lineClamp: 1,
                            children: "_",
                        }),
                    }),
                ],
            }),
            (0, r.jsx)("div", { className: lx.V1 }),
        ],
    });
}
var lE = n(899118);
let lg = Array(6)
        .fill(0)
        .map((e, t) => t),
    lC = [, , ,].fill(0).map((e, t) => t),
    l_ = [, , , ,].fill(0).map((e, t) => t);
function lI(e) {
    return (0, r.jsx)(lj, { ...e });
}
function lj(e) {
    let { context: t, query: n, entrypoint: l, isScrollCloseToBottom: i } = e,
        s = l === _.s4.TEXT,
        a = l === _.s4.TEXT,
        {
            loading: c,
            isEmptyState: d,
            commandResults: u,
            hasCommandResults: m,
            applicationResults: p,
        } = (function (e) {
            let {
                context: t,
                query: n,
                commandLimit: l,
                applicationLimit: i,
                searchesCommands: s = !0,
                searchesBots: a = !0,
                searchesActivities: r = !0,
            } = e;
            n.startsWith("/") && (n = n.substring(1));
            let {
                    commands: c,
                    commandSectionMap: d,
                    loading: u,
                } = (function (e) {
                    let { context: t, includeBuiltIn: n = !0, allowFetch: l = !0 } = e,
                        i = (0, g.SD)(t, !0, l),
                        s = (0, g.A4)(!0, l);
                    return o.useMemo(() => {
                        let e = i.result?.sections ?? {},
                            l = s.result?.sections ?? {},
                            a = [...Object.keys(e), ...Object.keys(l).filter((t) => !(t in e))];
                        n && a.push(ea.Ik.BUILT_IN);
                        let r = [],
                            o = {};
                        for (let e of a) {
                            let n = (0, g.Sx)(t, e),
                                l = n.sectionCommands ?? [];
                            (r.push(...l),
                                l.forEach((e) => {
                                    null != n.descriptor && (o[e.id] = n.descriptor);
                                }));
                        }
                        return {
                            commands: r,
                            commandSectionMap: o,
                            loading: !0 === i.fetchState.fetching || !0 === s.fetchState.fetching,
                        };
                    }, [t, n, i.fetchState.fetching, i.result?.sections, s.fetchState.fetching, s.result?.sections]);
                })({ context: t, includeBuiltIn: !0 }),
                { apps: m } = (function (e) {
                    let {
                            context: t,
                            onlyWithCommands: n,
                            includeBuiltIn: l,
                            allowFetch: i = !0,
                            includeEmbeddedApps: s,
                            includeNonEmbeddedApps: a,
                        } = e,
                        r = "channel" === t.type ? t.channel : void 0,
                        c = (0, ls.MW)(r, [k.kc.CHAT]).hasBaseAccessPermissions,
                        d = (0, g.SD)(t, c, i),
                        u = (0, g.A4)(c, i),
                        m = o.useCallback(
                            (e) => {
                                let t = e.descriptor.application;
                                return (
                                    null != t &&
                                    (!!(s && (0, I.Z$)(t)) ||
                                        (null != t && a && !(0, I.Z$)(t) && (!n || Object.keys(e.commands).length > 0)))
                                );
                            },
                            [s, a, n],
                        ),
                        p = [],
                        h = new Set();
                    if (null != d.result)
                        for (let e of Object.values(d.result.sections)) {
                            let t = e.descriptor.application;
                            null != t && m(e) && (p.push(t), h.add(t.id));
                        }
                    if (null != u.result)
                        for (let e of Object.values(u.result.sections)) {
                            let t = e.descriptor.application;
                            null != t && !h.has(t.id) && m(e) && p.push(t);
                        }
                    return (
                        a && l && p.push(I.N3),
                        { apps: p, loading: d?.fetchState.fetching === !0 || u?.fetchState.fetching === !0 }
                    );
                })({
                    context: t,
                    onlyWithCommands: !0,
                    includeBuiltIn: !0,
                    includeEmbeddedApps: r,
                    includeNonEmbeddedApps: a,
                }),
                p = (0, tz.A)({ guildId: "channel" === t.type ? t.channel.guild_id : null }),
                h = o.useMemo(() => {
                    var e, i, a, r, o, d, u;
                    let m, p, h, A, f;
                    if (!s) return [];
                    return lr(c, {
                        limit: l,
                        filterPredicates: [
                            ((m = (0, ls.Bh)("channel" === t.type ? t.channel : void 0, [k.kc.CHAT])),
                            (p = {}),
                            (e) => {
                                let { context: n, userId: l, roleIds: i, isImpersonating: s } = m;
                                if (!(e.applicationId in p)) {
                                    let {
                                            descriptor: a,
                                            isGuildInstalled: r,
                                            isUserInstalled: o,
                                        } = (0, g.Sx)(t, e.applicationId),
                                        c = n?.guild_id != null ? la.we(a?.permissions, n.guild_id, l, i, s) : null,
                                        d = n?.guild_id != null ? la._W(a?.permissions, n, n.guild_id) : null;
                                    p[e.applicationId] = {
                                        descriptor: a,
                                        applicationAllowedForUser: c,
                                        applicationAllowedForChannel: d,
                                        isGuildInstalled: r,
                                        isUserInstalled: o,
                                    };
                                }
                                let {
                                    descriptor: a,
                                    applicationAllowedForChannel: r,
                                    applicationAllowedForUser: o,
                                    isGuildInstalled: c,
                                    isUserInstalled: d,
                                } = p[e.applicationId];
                                return (
                                    la.zl(e, m, {
                                        applicationAllowedForUser: o,
                                        applicationAllowedForChannel: r,
                                        commandBotId: a?.botId,
                                        isGuildInstalled: c,
                                        isUserInstalled: d,
                                    }) === la.CA.ALLOWED
                                );
                            }),
                        ],
                        bucketPredicates: [
                            ((i = e = n),
                            (e) => {
                                let t = e.untranslatedName,
                                    n = e.displayName;
                                return t.startsWith(i) || n.startsWith(i);
                            }),
                            ((a = e),
                            (A = (h = a?.split(" "))[0]),
                            (f = h.slice(1).join(" ")),
                            (e) => {
                                let t = e.untranslatedName,
                                    n = e.displayName;
                                return (
                                    !!(
                                        (t.startsWith(A) && t.split(" ").slice(1).join(" ").startsWith(f)) ||
                                        (n.startsWith(A) && n.split(" ").slice(1).join(" ").startsWith(f))
                                    ) || !1
                                );
                            }),
                            ((r = e),
                            (e) => {
                                let t = e.untranslatedName,
                                    n = e.displayName;
                                return t.includes(r) || n.includes(r);
                            }),
                            ((o = e),
                            (e) => {
                                for (let { name: t, serverLocalizedName: n } of e.options ?? [])
                                    if (
                                        t.startsWith(o) ||
                                        `${e.untranslatedName} ${t}`.startsWith(o) ||
                                        (null != e.displayName && `${e.displayName} ${t}`.startsWith(o)) ||
                                        (null != n &&
                                            (n.startsWith(o) ||
                                                `${e.untranslatedName} ${n}`.startsWith(o) ||
                                                (null != e.displayName && `${e.displayName} ${n}`.startsWith(o))))
                                    )
                                        return !0;
                                return !1;
                            }),
                            ((d = e),
                            (e) => {
                                for (let { name: t, serverLocalizedName: n } of e.options ?? [])
                                    if (t.includes(d) || n?.includes(d)) return !0;
                                return !1;
                            }),
                        ],
                        sortComparers: [
                            ((u = { channel: "channel" === t.type ? t.channel : void 0 }),
                            (e, t) => {
                                let n = $.Ay.getScoreWithoutLoadingLatest(u, e);
                                return $.Ay.getScoreWithoutLoadingLatest(u, t) - n;
                            }),
                            ld,
                        ],
                    });
                }, [s, c, l, t, n]),
                A = o.useMemo(() => {
                    if (0 === h.length) return [];
                    let e = new Map(m.map((e) => [e.id, e]));
                    return eE().compact(
                        h.map((t) => {
                            let n = e.get(t.applicationId);
                            if (null == n) return null;
                            let l = d[t.id] ?? null;
                            return { command: t, application: n, section: l };
                        }),
                    );
                }, [m, h, d]),
                f = o.useMemo(() => {
                    var e, l, s, o, c;
                    let d,
                        u = [];
                    if (r) {
                        let e = new Set(
                            m.map((e) => {
                                let { id: t } = e;
                                return t;
                            }),
                        );
                        (u.push(...m),
                            u.push(
                                ...p
                                    .filter((t) => {
                                        let {
                                            application: { id: n },
                                        } = t;
                                        return !e.has(n);
                                    })
                                    .map((e) => {
                                        let { application: t } = e;
                                        return t;
                                    }),
                            ));
                    } else a && (u = m);
                    return lr(u, {
                        limit: i,
                        filterPredicates: [
                            ((d = (0, ls.Bh)("channel" === t.type ? t.channel : void 0, [
                                k.kc.CHAT,
                                k.kc.PRIMARY_ENTRY_POINT,
                            ])),
                            (e) => {
                                let { context: n, userId: l, roleIds: i, isImpersonating: s } = d,
                                    {
                                        descriptor: a,
                                        sectionCommands: r,
                                        isGuildInstalled: o,
                                        isUserInstalled: c,
                                    } = (0, g.Sx)(t, e.id),
                                    u = n?.guild_id != null ? la.we(a?.permissions, n.guild_id, l, i, s) : null,
                                    m = n?.guild_id != null ? la._W(a?.permissions, n, n.guild_id) : null;
                                return (
                                    null == r ||
                                    !(r.length > 0) ||
                                    r.some(
                                        (e) =>
                                            la.zl(e, d, {
                                                applicationAllowedForUser: u,
                                                applicationAllowedForChannel: m,
                                                commandBotId: a?.botId,
                                                isGuildInstalled: o,
                                                isUserInstalled: c,
                                            }) === la.CA.ALLOWED,
                                    )
                                );
                            }),
                        ],
                        bucketPredicates: [
                            ((l = e = n), (e) => (0, I.lq)(e).toLocaleLowerCase().startsWith(l.toLocaleLowerCase())),
                            ((s = e), (e) => (0, I.lq)(e).toLocaleLowerCase().includes(s.toLocaleLowerCase())),
                            ((o = e),
                            (e) => {
                                let t = (0, I.u8)(e)?.toLocaleLowerCase();
                                return t?.startsWith(o.toLocaleLowerCase()) ?? !1;
                            }),
                            ((c = e),
                            (e) => {
                                let t = (0, I.u8)(e)?.toLocaleLowerCase();
                                return t?.includes(c.toLocaleLowerCase()) ?? !1;
                            }),
                        ],
                        sortComparers: [lo, lc],
                    });
                }, [a, r, i, t, n, m, p]),
                x = A.length > 0,
                N = f.length > 0;
            return {
                commandResults: A,
                hasCommandResults: x,
                applicationResults: f,
                hasApplicationResults: N,
                isEmptyState: !x && !N,
                loading: u && s,
            };
        })({ context: t, query: n, searchesActivities: !0, searchesCommands: s, searchesBots: a }),
        {
            fetchState: h,
            applicationResults: f,
            fetchNextPage: x,
        } = (function (e) {
            let { context: t, query: n, fetches: l = !0, pageLimit: i = 1 / 0, entrypoint: s } = e;
            n.startsWith("/") && (n = n.substring(1));
            let a = s === _.s4.VOICE,
                r = "channel" === t.type ? t.channel.guild_id : void 0,
                [c, d] = o.useState(1),
                u = o.useRef(c);
            u.current = c;
            let { fetchState: m, totalPages: p } = (0, A.cf)(
                    [ln.A],
                    () => ({
                        fetchState: ln.A.getFetchState({
                            query: n,
                            guildId: r,
                            page: c,
                            integrationType: ll.b.USER_INSTALL,
                            minUserInstallCommandCount: 1,
                            excludeAppsWithCustomInstallUrl: !0,
                            excludeNonEmbeddedApps: a,
                            excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: !0,
                            source: li.V.APP_LAUNCHER,
                        }),
                        totalPages:
                            ln.A.getSearchResults({
                                query: n,
                                guildId: r,
                                page: c,
                                integrationType: ll.b.USER_INSTALL,
                                minUserInstallCommandCount: 1,
                                excludeAppsWithCustomInstallUrl: !0,
                                excludeNonEmbeddedApps: a,
                                excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: !0,
                                source: li.V.APP_LAUNCHER,
                            })?.totalPages ?? 0,
                    }),
                    [n, r, c, a],
                ),
                h = o.useMemo(
                    () =>
                        Array.from(
                            { length: m === ln.e.FETCHED || m === ln.e.ERROR ? c : c - 1 },
                            (e, t) =>
                                ln.A.getSearchResults({
                                    query: n,
                                    guildId: r,
                                    page: t + 1,
                                    integrationType: ll.b.USER_INSTALL,
                                    minUserInstallCommandCount: 1,
                                    excludeAppsWithCustomInstallUrl: !0,
                                    excludeNonEmbeddedApps: a,
                                    excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: !0,
                                    source: li.V.APP_LAUNCHER,
                                })?.results ?? [],
                        ),
                    [m, r, n, c, a],
                ),
                f = o.useCallback(() => {
                    let e = h.length;
                    m === ln.e.FETCHED &&
                        e === u.current &&
                        e > 0 &&
                        e < p &&
                        e < i &&
                        h[e - 1].length > 0 &&
                        (u.current++, d((e) => e + 1));
                }, [m, i, h, p]),
                x = o.useCallback(
                    (e) => {
                        let { query: t, page: n, guildId: l } = e;
                        X.$P({
                            query: t,
                            guildId: l,
                            options: {
                                page: n,
                                integrationType: ll.b.USER_INSTALL,
                                minUserInstallCommandCount: 1,
                                excludeAppsWithCustomInstallUrl: !0,
                                excludeNonEmbeddedApps: a,
                                excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: !0,
                                source: li.V.APP_LAUNCHER,
                            },
                        });
                    },
                    [a],
                );
            return (
                o.useEffect(() => {
                    l && x({ query: n, page: c, guildId: r });
                }, [n, r, x, c, l]),
                o.useEffect(() => {
                    d(1);
                }, [r, n]),
                { fetchState: m, applicationResults: h.flat(), fetchNextPage: f }
            );
        })({ query: n, context: t, fetches: !0, pageLimit: 5, entrypoint: l });
    o.useEffect(() => {
        i && h === ln.e.FETCHED && x();
    }, [x, h, i]);
    let N = null == h || h === ln.e.FETCHING,
        E = o.useMemo(() => {
            let e = p.map((e) => ({ application: e, installOnDemand: !0 })),
                t = new Set(
                    p.map((e) => {
                        let { id: t } = e;
                        return t;
                    }),
                ),
                n = eE().compact(
                    f.map((e) =>
                        e.type === lt.j.CONNECTION || t.has(e.data.id)
                            ? null
                            : { application: e.data, installOnDemand: !0 },
                    ),
                );
            return [...e, ...n];
        }, [f, p]),
        C = E.length > 0,
        j = d && !C && !N;
    return (o.useEffect(() => {
        if (c) return;
        let e = u.length + E.length;
        if (e > 0) {
            let t = et.intl.formatToPlainString(et.t.ZGVL3g, { count: e });
            n3.O.announce(t, "polite");
        }
    }, [n, u.length, E.length, c]),
    c)
        ? (0, r.jsx)(lb, {})
        : j
          ? (0, r.jsx)(n9, {
                type: _.wg.SEARCH_EMPTY,
                searchQuery: n,
                textContent: l === _.s4.TEXT ? et.intl.string(et.t.LSNOYf) : et.intl.string(et.t.Clu7Qh),
            })
          : (0, r.jsxs)("div", {
                children: [
                    m && (0, r.jsx)(ly, { context: t, commandResults: u, query: n }),
                    (C || N) &&
                        (0, r.jsx)(lP, {
                            context: t,
                            applicationResults: E,
                            includePlaceholder: N,
                            query: n,
                            searchesBots: a,
                        }),
                ],
            });
}
function ly(e) {
    let { context: t, commandResults: n, query: l } = e,
        i = n.length > 4,
        s = o.useMemo(() => (i ? n.slice(0, 4) : n), [n, i]),
        [a, c] = o.useState(!1),
        d = (0, nC.Ay)(a) ?? a,
        m = o.useCallback(() => c((e) => !e), []),
        h = ((0, nC.Ay)(l) ?? l)[0] !== l[0],
        A = a && !h;
    o.useLayoutEffect(() => c(!1), [h]);
    let {
        ref: f,
        isTransitioning: x,
        onTransitionEnd: N,
    } = (0, tm.A)({ key: l, isExpanded: A, durationMs: 200, maxAnimationHeight: 680 });
    o.useEffect(() => {
        !d &&
            a &&
            (0, u.zV)(es.HAw.APP_LAUNCHER_SECTION_VIEW_MORE, {
                section_name: _.yK.SEARCH,
                source: p.A.entrypoint(),
                num: n.length,
            });
    }, [n.length, d, a]);
    let E = A || x,
        g = A ? n5.buttonTypes.VIEW_LESS : n5.buttonTypes.VIEW_MORE,
        C = E ? n : s;
    return (0, r.jsxs)("div", {
        children: [
            (0, r.jsx)(n5, { title: et.intl.string(et.t["0hKkS+"]), buttonType: g, onClickViewButton: i ? m : void 0 }),
            (0, r.jsx)("div", {
                className: lE._,
                ref: f,
                onTransitionEnd: N,
                children: C.map((e, n) => {
                    let { command: i, application: s, section: a } = e;
                    return (0, r.jsx)(
                        lf,
                        {
                            command: i,
                            application: s,
                            query: l,
                            searchResultsPosition: n,
                            onClick: () => {
                                let e = p.A.entrypoint();
                                (B.k(_.Se.DISMISSED),
                                    (0, W.Mv)({
                                        command: i,
                                        location: D.Oh.APP_LAUNCHER_HOME_SEARCH,
                                        sectionName: _.yK.SEARCH,
                                    }),
                                    "channel" === t.type &&
                                        (U.Gf({
                                            channelId: t.channel.id,
                                            command: i,
                                            section: a,
                                            location: D.Oh.APP_LAUNCHER_HOME_SEARCH,
                                            triggerSection: void 0,
                                            queryLength: l.length,
                                            sectionName: _.yK.SEARCH,
                                            query: l,
                                            searchResultsPosition: n,
                                            source: e,
                                        }),
                                        V._.dispatch(es.jej.FOCUS_CHANNEL_TEXT_AREA, { channelId: t.channel.id })));
                            },
                        },
                        i.id,
                    );
                }),
            }),
        ],
    });
}
function lv(e) {
    let { trackSearchResultsItemImpressionRef: t } = lh({
        applicationId: e.application.id,
        query: e.query,
        searchResultsPosition: e.resultsPosition,
    });
    return (0, r.jsx)("div", {
        className: lE.Gn,
        ref: (e) => {
            t.current = e;
        },
        children: (0, r.jsx)(n0, { ...e, tracksImpression: !1, enableVideoBanner: !0 }),
    });
}
function lP(e) {
    let { context: t, applicationResults: n, includePlaceholder: l, query: i, searchesBots: s } = e;
    return s
        ? (0, r.jsxs)("div", {
              children: [
                  (0, r.jsx)(n5, { title: et.intl.string(et.t.PHjkRE) }),
                  (0, r.jsxs)("div", {
                      className: lE._,
                      children: [
                          n.map((e, n) => {
                              let { application: l, installOnDemand: s } = e;
                              return (0, r.jsx)(
                                  lS,
                                  {
                                      context: t,
                                      application: l,
                                      location: D.Oh.APP_LAUNCHER_HOME_SEARCH,
                                      sectionName: _.yK.SEARCH,
                                      resultsPosition: n,
                                      installOnDemand: s,
                                      query: i,
                                  },
                                  l.id,
                              );
                          }),
                          l && lC.map((e) => (0, r.jsx)(lN, {}, e)),
                      ],
                  }),
              ],
          })
        : (0, r.jsxs)("div", {
              children: [
                  (0, r.jsx)(n5, { title: et.intl.string(et.t.shUONg) }),
                  (0, r.jsxs)("div", {
                      className: lE.H$,
                      children: [
                          n.map((e, n) => {
                              let { application: l, installOnDemand: s } = e;
                              return (0, r.jsx)(
                                  lv,
                                  {
                                      context: t,
                                      application: l,
                                      look: nB.LARGE_BANNER,
                                      location: D.Oh.APP_LAUNCHER_HOME_SEARCH,
                                      sectionName: _.yK.SEARCH,
                                      resultsPosition: n,
                                      installOnDemand: s,
                                      query: i,
                                  },
                                  l.id,
                              );
                          }),
                          l && l_.map((e) => (0, r.jsx)(n2, { look: nB.LARGE_BANNER }, e)),
                      ],
                  }),
              ],
          });
}
function lS(e) {
    let { onClickAppCard: t } = nJ(e);
    return (0, r.jsx)(lf, {
        application: e.application,
        onClick: t,
        query: e.query,
        searchResultsPosition: e.resultsPosition,
    });
}
function lb() {
    return (0, r.jsxs)("div", {
        children: [
            (0, r.jsx)(n5, { title: et.intl.string(et.t["0hKkS+"]) }),
            (0, r.jsx)("div", { className: lE._, children: lg.map((e) => (0, r.jsx)(lN, {}, e)) }),
            (0, r.jsx)(n5, { title: et.intl.string(et.t.PHjkRE) }),
            (0, r.jsx)("div", { className: lE._, children: lC.map((e) => (0, r.jsx)(lN, {}, e)) }),
        ],
    });
}
var lT = n(169495);
let lL = [],
    lR = [, , , ,].fill(0).map((e, t) => t),
    lO = [
        { cards: [, , , ,].fill(0).map((e, t) => t), look: nB.MEDIUM_BANNER },
        { cards: [, , , ,].fill(0).map((e, t) => t), look: nB.ROW },
        { cards: [, , , ,].fill(0).map((e, t) => t), look: nB.ROW },
    ],
    lk = tw.K.APP_LAUNCHER_IN_TEXT;
function lM(e) {
    let { context: t, entrypoint: n, searchQuery: l, setSearchQuery: i, setScroller: s, isScrollCloseToBottom: a } = e,
        c = (0, A.bG)([e5.A], () => e5.A.getIsEnabled(), []),
        d = n === _.s4.TEXT && "channel" === t.type && null != t.channel && !t.channel.isPrivate(),
        u = (0, I.sw)(n),
        m = !(0, I.sw)(n),
        p = n === _.s4.TEXT,
        [h, x] = lG(!0),
        [N, E] = lG(d),
        [g, C] = lG(u),
        [j, y] = lG(m),
        v = h && N && g && j,
        P = (u || d) && !v,
        S = m && c;
    (o.useEffect(() => {
        let e = "channel" === t.type ? t.channel?.guild_id : void 0;
        (0, tG.L)({ guildId: e, force: !0 });
    }, [t]),
        o.useEffect(() => {
            n === _.s4.VOICE && tF.LK();
        }, [n]));
    let b = l.length > 0;
    return (0, r.jsxs)("div", {
        className: lT.kL,
        children: [
            S ? (0, r.jsx)(lU, {}) : null,
            (0, r.jsx)(lD, {
                searchQuery: l,
                setSearchQuery: i,
                guildId: "channel" === t.type ? t.channel.getGuildId() : null,
                placeholder: p ? et.intl.string(et.t.ziyFv2) : et.intl.string(et.t["pw+r5b"]),
            }),
            (0, r.jsx)(f.Ip, {
                ref: s,
                className: lT.Ph,
                fade: !0,
                children: b
                    ? (0, r.jsx)(lI, { context: t, query: l, entrypoint: n, isScrollCloseToBottom: a })
                    : (0, r.jsxs)("div", {
                          children: [
                              (0, r.jsx)(lw, { context: t, entrypoint: n, onEmptyState: x }),
                              d && (0, r.jsx)(lV, { context: t, onEmptyState: E }),
                              u && (0, r.jsx)(lB, { context: t, entrypoint: n, onEmptyState: C }),
                              m && (0, r.jsx)(lW, { context: t, onEmptyState: y }),
                              v &&
                                  (0, r.jsx)(n9, {
                                      type: _.wg.HOME_EMPTY,
                                      textContent:
                                          n === _.s4.TEXT ? et.intl.string(et.t.iKZctW) : et.intl.string(et.t.RL7Ncg),
                                  }),
                              P && (0, r.jsx)(le.A, {}),
                          ],
                      }),
            }),
        ],
    });
}
function lU() {
    return (0, r.jsxs)("div", {
        className: lT.G,
        children: [
            (0, r.jsx)(b.E, { className: lT.TR, variant: "body-sm/normal", children: et.intl.string(et.t.tZ3FNs) }),
            (0, r.jsx)(ta, { hideSearch: !0 }),
        ],
    });
}
function lH(e) {
    ((0, B.k)(_.Se.DISMISSED), p.A.shouldShowPopup() || p.A.shouldShowModal() || e());
}
function lD(e) {
    let { searchQuery: t, setSearchQuery: n, placeholder: l, guildId: i } = e,
        s = o.useRef(null),
        [a, c] = o.useState(!1),
        d = o.useMemo(
            () =>
                eE().debounce(
                    (e) => {
                        (0, u.zV)(es.HAw.APP_LAUNCHER_SEARCH_QUERY_TYPED, {
                            query: e,
                            source: p.A.entrypoint(),
                            location: D.Oh.APP_LAUNCHER_HOME,
                        });
                    },
                    400,
                    { leading: !1, trailing: !0 },
                ),
            [],
        ),
        m = o.useCallback(() => n(""), [n]),
        h = o.useCallback(() => {
            (c(!0),
                (0, u.zV)(es.HAw.APP_LAUNCHER_SEARCH_FOCUSED, {
                    source: p.A.entrypoint(),
                    location: D.Oh.APP_LAUNCHER_HOME,
                }));
        }, []),
        A = o.useCallback(() => {
            c(!1);
        }, []),
        f = o.useCallback(
            (e) => {
                (a || h(), n(e), d(e));
            },
            [a, n, h, d],
        );
    return (
        o.useEffect(() => {
            let e = s.current;
            if (null != e)
                return (
                    e.addEventListener("click", t),
                    () => {
                        e.removeEventListener("click", t);
                    }
                );
            function t() {
                a || h();
            }
        }, [a, h]),
        (0, r.jsxs)("div", {
            className: lT.PP,
            children: [
                (0, r.jsx)("div", {
                    className: lT.ON,
                    children: (0, r.jsx)(tl.I, {
                        ref: s,
                        placeholder: l,
                        query: t,
                        onChange: f,
                        onClear: m,
                        onFocus: A,
                        autoFocus: !0,
                    }),
                }),
                null != i
                    ? (0, r.jsx)(t8, { guildId: i, location: "AppLauncherHome", size: "md", closeSurface: lH })
                    : null,
            ],
        })
    );
}
function lw(e) {
    let { context: t, entrypoint: n, onEmptyState: l } = e,
        i = n === _.s4.VOICE,
        { frecentApps: s, loading: a } = (function (e) {
            let { context: t, onlyActivityApps: n, allowCommandFetch: l, includeAuthorizedAppsAndFetch: i } = e,
                { sectionDescriptors: s, loading: a } = H.cu({ context: t, filters: np, options: nh, allowFetch: l });
            return {
                loading: a,
                frecentApps: (function (e) {
                    let {
                            sectionDescriptors: t,
                            context: n,
                            onlyActivityApps: l,
                            includeAuthorizedAppsAndFetch: i,
                        } = e,
                        s = (0, A.bG)([nr.A], () => nr.A.getFetchState());
                    o.useEffect(() => {
                        i && s === nr.FetchState.NOT_FETCHED && na.A.fetch();
                    }, [i, s]);
                    let a = (0, A.yK)([nr.A], () =>
                            i
                                ? nr.A.getNewestTokens().filter((e) => e.scopes.includes(t6.F.APPLICATIONS_COMMANDS))
                                : [],
                        ),
                        r = t.filter((e) => e.id !== ea.Ik.FRECENCY && e.id !== ea.Ik.BUILT_IN),
                        c = "contextless" === n.type,
                        d = o.useMemo(() => {
                            let e = [];
                            return (c && e.push(nm.gq), e);
                        }, [c]),
                        u = ni(r, a),
                        m = (0, A.bG)([eB.default], () => eB.default.getCurrentUser()?.nsfwAllowed);
                    return o.useMemo(() => {
                        function e(e) {
                            return !(!1 === m && (0, ns.A)(e.id));
                        }
                        return l
                            ? u
                                  .filter(
                                      (e) =>
                                          null != e.application &&
                                          (0, I.Z$)(e.application) &&
                                          null != (0, tr.eI)(n, e.id),
                                  )
                                  .filter((e) => !d.includes(e.id))
                                  .filter(e)
                            : u.filter((e) => !d.includes(e.id)).filter(e);
                    }, [l, u, n, d, m]);
                })({ sectionDescriptors: s, context: t, onlyActivityApps: n, includeAuthorizedAppsAndFetch: i }),
            };
        })({ context: t, onlyActivityApps: i, allowCommandFetch: !0, includeAuthorizedAppsAndFetch: !0 }),
        c = o.useMemo(() => {
            let e = [];
            for (let t of s) null != t.application && e.push({ application: t.application });
            return e;
        }, [s]),
        d = et.intl.string(et.t["s+UQpc"]),
        m = d;
    i && (m = et.intl.string(et.t["2pFD8L"]));
    let { items: p, handleViewMore: h } = lz({
        title: m,
        look: n === _.s4.VOICE ? nB.LARGE_BANNER : nB.ROW,
        items: c,
        limit: 8,
        sectionName: _.yK.RECENT_APPS,
    });
    o.useEffect(() => {
        a ||
            (0 !== p.length &&
                (0, u.zV)(es.HAw.APP_LAUNCHER_FRECENTS_SEEN, {
                    num: p.length,
                    section_name: _.yK.RECENT_APPS,
                    location: _.W8.HOME,
                    source: n,
                }));
    }, [p.length, n, a]);
    let f = !a && 0 === p.length;
    return (o.useEffect(() => {
        l(f);
    }, [f, l]),
    !(function (e) {
        let { apps: t, onlyActivityApps: n } = e,
            l = o.useMemo(
                () =>
                    n
                        ? t.map((e) => {
                              let { application: t } = e;
                              return t.id;
                          })
                        : [],
                [t, n],
            );
        (0, C.A)(l);
    })({ apps: p, onlyActivityApps: i }),
    a || f)
        ? null
        : (0, r.jsxs)("div", {
              children: [
                  (0, r.jsx)(n5, { title: d, buttonType: n5.buttonTypes.VIEW_MORE, onClickViewButton: h }),
                  (0, r.jsx)("div", {
                      className: lT._,
                      children: (0, r.jsx)("div", {
                          className: lT.Ye,
                          children: p.map((e, n) => {
                              let { application: l } = e;
                              return i
                                  ? (0, r.jsx)(
                                        n1,
                                        {
                                            context: t,
                                            application: l,
                                            look: nB.ICON,
                                            location: _.W8.HOME,
                                            sectionName: _.yK.RECENT_APPS,
                                            resultsPosition: n,
                                            isOneClickCTA: !0,
                                            fetchesApplication: !1,
                                        },
                                        l.id,
                                    )
                                  : (0, r.jsx)(
                                        n0,
                                        {
                                            context: t,
                                            application: l,
                                            look: nB.ICON,
                                            location: _.W8.HOME,
                                            sectionName: _.yK.RECENT_APPS,
                                            resultsPosition: n,
                                        },
                                        l.id,
                                    );
                          }),
                      }),
                  }),
              ],
          });
}
function lW(e) {
    let { context: t, onEmptyState: n } = e;
    tK();
    let l = (0, tz.A)({ guildId: "channel" === t.type ? t.channel?.getGuildId() : void 0 }),
        i = nB.LARGE_BANNER,
        { trackSectionImpressionRef: s } = (0, n8.A)({
            sectionName: _.yK.ACTIVITIES,
            numItems: l.length,
            numVisibleItems: l.length,
        }),
        a = nf(),
        c = 0 === l.length;
    return (o.useEffect(() => {
        n(c);
    }, [n, c]),
    c)
        ? null
        : (0, r.jsxs)("div", {
              children: [
                  (0, r.jsx)("div", {
                      ref: (e) => {
                          s.current = e;
                      },
                      children: (0, r.jsx)(n5, { title: et.intl.string(et.t.shUONg) }),
                  }),
                  (0, r.jsx)("div", {
                      className: lT.a2,
                      children: l.map((e, n) => {
                          let { application: l } = e;
                          return (0, r.jsx)(
                              n1,
                              {
                                  context: t,
                                  application: l,
                                  look: i,
                                  location: D.Oh.APP_LAUNCHER_HOME,
                                  sectionName: _.yK.ACTIVITIES,
                                  resultsPosition: n,
                                  sectionOverallPosition: 0,
                                  isOneClickCTA: !a,
                                  fetchesApplication: !1,
                              },
                              l.id,
                          );
                      }),
                  }),
              ],
          });
}
function lV(e) {
    let { context: t, onEmptyState: n } = e,
        l = _.yK.APPS_IN_THIS_SERVER,
        { appsInThisServer: i, isLoading: s } = (function (e) {
            let { context: t } = e,
                n = "channel" === t.type ? t.channel : void 0,
                l = (0, g.ON)(n?.guild_id, !0),
                i = (0, A.bG)([eB.default], () => eB.default.getCurrentUser()?.nsfwAllowed),
                { commandsByActiveSection: s, loading: a } = H.cu({
                    context: t,
                    filters: { commandTypes: [k.kc.CHAT, k.kc.PRIMARY_ENTRY_POINT] },
                    options: { placeholderCount: 0, limit: 10, includeFrecency: !0 },
                    allowFetch: !0,
                }),
                r = o.useMemo(
                    () =>
                        s.reduce((e, t) => {
                            let { section: n, data: l } = t;
                            return (l.length > 0 && e.add(n.id), e);
                        }, new Set()),
                    [s],
                ),
                c = ni(
                    o.useMemo(
                        () =>
                            Object.values(l.result?.sections ?? {})
                                .map((e) => {
                                    let { descriptor: t } = e;
                                    return t;
                                })
                                .filter((e) => !(e.id in nA.gZ) && r.has(e.id)),
                        [l.result?.sections, r],
                    ),
                );
            return {
                appsInThisServer: o.useMemo(
                    () =>
                        eE()
                            .compact(
                                c.map((e) => {
                                    let { application: t } = e;
                                    return t;
                                }),
                            )
                            .filter((e) => !(!1 === i && (0, ns.A)(e.id)))
                            .map((e) => ({ application: e })),
                    [i, c],
                ),
                isLoading: l.fetchState.fetching || a,
            };
        })({ context: t }),
        { items: a, handleViewMore: c } = lz({
            title: et.intl.string(et.t.KfkuGc),
            look: nB.ROW,
            items: i,
            limit: 4,
            sectionName: l,
        }),
        { trackSectionImpressionRef: d } = (0, n8.A)({ sectionName: l, numItems: i.length, numVisibleItems: a.length }),
        u = !s && 0 === a.length;
    return (o.useEffect(() => {
        n(u);
    }, [u, n]),
    u)
        ? null
        : (0, r.jsxs)("div", {
              children: [
                  (0, r.jsx)("div", {
                      ref: (e) => {
                          d.current = e;
                      },
                      children: (0, r.jsx)(n5, {
                          title: et.intl.string(et.t.KfkuGc),
                          buttonType: n5.buttonTypes.VIEW_MORE,
                          onClickViewButton: c,
                      }),
                  }),
                  (0, r.jsx)("div", {
                      className: lT.l2,
                      children: s
                          ? lR.map((e) => (0, r.jsx)(n2, { look: nB.ROW }, e))
                          : a.map((e, n) => {
                                let { application: i } = e;
                                return null != i
                                    ? (0, r.jsx)(
                                          n0,
                                          {
                                              context: t,
                                              application: i,
                                              look: nB.ROW,
                                              sectionName: l,
                                              resultsPosition: n,
                                              location: D.Oh.APP_LAUNCHER_HOME,
                                          },
                                          i.id,
                                      )
                                    : null;
                            }),
                  }),
              ],
          });
}
function lB(e) {
    let { context: t, entrypoint: n, onEmptyState: l } = e,
        {
            fetchState: i,
            recommendationsSections: s,
            isInstallOnDemand: a,
        } = (function (e) {
            let { context: t, entrypoint: n } = e,
                l = (0, A.bG)([t9.default], () => t9.default.onlyShowPreviewAppCollections)
                    ? tU.W.PREVIEW
                    : tU.W.ACTIVE;
            o.useEffect(() => {
                (0, X.An)({ surface: lk, activeState: l });
            }, [l]);
            let { sectionDescriptors: i } = H.cu({
                    context: t,
                    filters: { commandTypes: [k.kc.CHAT] },
                    options: { placeholderCount: 0, limit: 10, includeFrecency: !0 },
                    allowFetch: !0,
                }),
                s = o.useCallback((e) => null == i.find((t) => t.id === e.id), [i]),
                a = (0, A.bG)([t3.A], () => t3.A.getFetchState({ surface: lk, activeState: l })),
                r = (0, A.bG)([t3.A], () => t3.A.getCollections({ surface: lk, activeState: l })),
                c = n === _.s4.VOICE;
            return {
                fetchState: a,
                recommendationsSections: o.useMemo(() => (c ? (0, I.hX)(r) : r), [r, c]),
                isInstallOnDemand: s,
            };
        })({ context: t, entrypoint: n }),
        c = (function (e) {
            let { context: t, recommendationsSections: n } = e;
            tK();
            let l = (0, tz.A)({ guildId: "channel" === t.type ? t.channel?.getGuildId() : void 0 });
            return o.useMemo(() => {
                if (!n.some((e) => (0, tB.Lt)(e.flags, tH.APPENDS_REMAINING_ACTIVITIES))) return lL;
                let e = new Set();
                return (
                    n.forEach((t) => {
                        t.application_directory_collection_items.forEach((t) => {
                            t.type === tW.L.APPLICATION && e.add(t.application.id);
                        });
                    }),
                    l.filter((t) => !e.has(t.application.id))
                );
            }, [n, l]);
        })({ context: t, recommendationsSections: s }),
        d = i === t3.e.FETCHING,
        u = !d && 0 === s.length;
    return (o.useEffect(() => {
        l(u);
    }, [u, l]),
    u)
        ? null
        : d
          ? lO.map((e, t) => {
                let { cards: n, look: l } = e;
                return (0, r.jsxs)(
                    "div",
                    {
                        children: [
                            (0, r.jsx)(n5.Loading, {}),
                            (0, r.jsx)("div", {
                                className: l === nB.ROW ? lT.l2 : lT.a2,
                                children: n.map((e) => (0, r.jsx)(n2, { look: l }, e)),
                            }),
                        ],
                    },
                    t,
                );
            })
          : s.map((e, n) =>
                (0, r.jsx)(
                    lF,
                    {
                        recommendationsSection: e,
                        remainingActivities: c,
                        isInstallOnDemand: a,
                        position: n,
                        context: t,
                    },
                    e.id,
                ),
            );
}
function lF(e) {
    let t,
        n,
        { recommendationsSection: l, remainingActivities: i, isInstallOnDemand: s, position: a, context: c } = e,
        d = l.title;
    switch (l.type) {
        case tV.Y.BANNER_CARDS:
            t = nB.LARGE_BANNER;
            break;
        case tV.Y.SMALL_BANNER_CARDS:
            t = nB.MEDIUM_BANNER;
            break;
        default:
            t = nB.ROW;
    }
    let u = o.useMemo(() => {
            let e = l.application_directory_collection_items
                .map((e) => {
                    if (e.type === tW.L.APPLICATION)
                        return {
                            collectionItemId: e.id,
                            collectionItemImageHash: e.image_hash,
                            showsPromoted: (0, tB.Lt)(e.flags, tD.PROMOTED),
                            application: e.application,
                            installOnDemand: s(e.application),
                        };
                })
                .filter(t4.Vq);
            return (
                (0, tB.Lt)(l.flags, tH.APPENDS_REMAINING_ACTIVITIES) &&
                    e.push(
                        ...i.map((e) => {
                            let { application: t } = e;
                            return {
                                collectionItemId: void 0,
                                collectionItemImageHash: void 0,
                                showsPromoted: !1,
                                application: t,
                                installOnDemand: !0,
                            };
                        }),
                    ),
                e
            );
        }, [s, l.application_directory_collection_items, l.flags, i]),
        m = l.title;
    switch (l.type) {
        case tV.Y.BANNER_CARDS:
        case tV.Y.SMALL_BANNER_CARDS:
            n = 6;
            break;
        case tV.Y.EXPANDABLE_LIST:
        default:
            n = 4;
    }
    let { items: p, handleViewMore: h } = lz({
            title: d,
            look: t,
            items: u,
            limit: n,
            sectionName: m,
            sectionOverallPosition: a,
        }),
        { trackSectionImpressionRef: A } = (0, n8.A)({ sectionName: m, numItems: u.length, numVisibleItems: p.length }),
        f = l.type !== tV.Y.SMALL_BANNER_CARDS;
    return (0, r.jsxs)("div", {
        children: [
            (0, r.jsx)("div", {
                ref: (e) => {
                    A.current = e;
                },
                children: (0, r.jsx)(n5, {
                    title: l.title,
                    buttonType: n5.buttonTypes.VIEW_MORE,
                    onClickViewButton: h,
                }),
            }),
            (0, r.jsx)("div", {
                className: t === nB.ROW ? lT.l2 : lT.a2,
                children: p.map((e, n) => {
                    let l,
                        {
                            collectionItemId: i,
                            collectionItemImageHash: s,
                            application: o,
                            installOnDemand: d,
                            showsPromoted: u,
                        } = e;
                    return (
                        null != i && null != s && (l = (0, t7.DH)({ itemId: i, hash: s, containerWidth: 500 })),
                        (0, r.jsx)(
                            n0,
                            {
                                context: c,
                                application: o,
                                look: t,
                                sectionName: m,
                                resultsPosition: n,
                                location: D.Oh.APP_LAUNCHER_HOME,
                                installOnDemand: d,
                                enableVideoBanner: f,
                                sectionOverallPosition: a,
                                overrideImageUrl: l,
                                showsPromoted: u,
                            },
                            `${n}-${o.id}`,
                        )
                    );
                }),
            }),
        ],
    });
}
function lG(e) {
    let [t, n] = o.useState(!e);
    return [
        t,
        o.useCallback(function () {
            let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
            n(e);
        }, []),
    ];
}
function lz(e) {
    let { title: t, look: n, items: l, limit: i, sectionName: s, sectionOverallPosition: a } = e,
        { pushHistory: r } = (0, h.uM)();
    return o.useMemo(
        () =>
            l.length <= i
                ? { items: l, handleViewMore: void 0 }
                : {
                      items: l.slice(0, i),
                      handleViewMore: () => {
                          ((0, u.zV)(es.HAw.APP_LAUNCHER_SECTION_VIEW_MORE, {
                              section_name: s,
                              source: p.A.entrypoint(),
                              num: l.length,
                          }),
                              r({
                                  type: h.Wy.LIST,
                                  title: t,
                                  look: n,
                                  items: l,
                                  sectionName: s,
                                  sectionOverallPosition: a,
                              }));
                      },
                  },
        [l, i, s, r, t, n, a],
    );
}
var l$ = n(359848);
function lX(e) {
    let { context: t, entrypoint: n, title: l, look: i, items: s, sectionName: a, sectionOverallPosition: c } = e,
        d = nf(),
        u = o.useMemo(() => (n === _.s4.TEXT ? n0 : n1), [n]);
    return (0, r.jsxs)("section", {
        className: l$.kL,
        "aria-label": et.intl.formatToPlainString(et.t.iobNIB, { sectionTitle: l }),
        children: [
            (0, r.jsxs)("div", {
                className: l$.wx,
                children: [
                    (0, r.jsx)(eS, { className: l$.Gv }),
                    (0, r.jsx)(O.D, { variant: "heading-sm/medium", color: "text-strong", children: l }),
                ],
            }),
            (0, r.jsx)(f.Ip, {
                children: (0, r.jsx)("div", {
                    className: v()({ [l$.wf]: i !== nB.ROW, [l$.Ge]: i === nB.ROW }),
                    children: s.map((e, n) => {
                        let { application: l, installOnDemand: s, showsPromoted: o } = e;
                        return (0, r.jsx)(
                            u,
                            {
                                context: t,
                                application: l,
                                look: i,
                                sectionName: a,
                                resultsPosition: n,
                                location: D.Oh.APP_LAUNCHER_LIST_VIEW_ALL,
                                installOnDemand: s,
                                isOneClickCTA: d,
                                sectionOverallPosition: c,
                                showsPromoted: o,
                            },
                            l.id,
                        );
                    }),
                }),
            }),
        ],
    });
}
var lK = n(529777);
let lY = { width: 500, height: Y.$V },
    lq = { height: Y.$V },
    lZ = o.memo(function (e) {
        let { context: t, entrypoint: n, initHistory: l, ref: i } = e,
            { analyticsLocations: s } = (0, m.Ay)(d.A.APP_LAUNCHER);
        return (
            o.useEffect(() => {
                (0, u.zV)(es.HAw.APPLICATION_COMMAND_TOP_OF_FUNNEL, { source: n, location: "app_launcher" });
            }, [n]),
            o.useEffect(() => {
                let e = Date.now();
                return () => {
                    (0, u.zV)(es.HAw.APP_LAUNCHER_CLOSED, {
                        reason: p.A.closeReason(),
                        time_spent: Date.now() - e,
                        source: n,
                    });
                };
            }, [n]),
            (0, r.jsx)("div", {
                className: lK.jP,
                ref: i,
                style: lY,
                children: (0, r.jsx)("div", {
                    className: lK.FG,
                    children: (0, r.jsx)(m.f5, {
                        value: s,
                        children: (0, r.jsx)(lQ, {
                            initHistory: l,
                            children: (0, r.jsx)(lJ, { context: t, entrypoint: n }),
                        }),
                    }),
                }),
            })
        );
    });
function lQ(e) {
    let { initHistory: t, children: n } = e,
        [l, i] = o.useState(t ?? [{ type: h.Wy.HOME }]),
        [s, a] = o.useState({}),
        c = l[l.length - 1],
        [d, u] = o.useState(!1),
        m = o.useCallback((e) => {
            i((t) => [...t, e]);
        }, []),
        p = o.useCallback(() => {
            let e = null;
            (i((t) => (t.length <= 1 ? t : ((e = t[t.length - 1]), t.slice(0, -1)))),
                a((t) => (null == e ? t : { ...t, [e.type]: e })));
        }, []),
        A = o.useCallback((e) => l.findLast((t) => t.type === e) ?? s[e], [l, s]),
        f = o.useMemo(
            () => ({
                history: l,
                discard: s,
                currentView: c,
                pushHistory: m,
                goBack: p,
                getMostRecentHistoryItemByType: A,
                isSlideReady: d,
                setSlideReady: u,
            }),
            [l, s, c, m, p, A, d],
        );
    return (0, r.jsx)(h.L8.Provider, { value: f, children: n });
}
function lJ(e) {
    let { context: t, entrypoint: n } = e,
        [l, i] = o.useState(""),
        { setScroller: s, isCloseToBottom: a } = (function (e) {
            let [t, n] = o.useState(null),
                [l, i] = o.useState(!1),
                s = o.useRef(0);
            return (
                o.useEffect(() => {
                    t?.scrollTo(0, 0);
                }, [t, e]),
                o.useEffect(() => {
                    if (null != t)
                        return (
                            t.scrollTo(0, s.current),
                            t.addEventListener("scroll", e),
                            () => {
                                t.removeEventListener("scroll", e, !1);
                            }
                        );
                    function e() {
                        null == t ||
                            ((s.current = t.scrollTop), i(t.scrollHeight - (t.scrollTop + t.clientHeight) < 340));
                    }
                }, [t]),
                { setScroller: n, isCloseToBottom: l }
            );
        })(l),
        { currentView: d, getMostRecentHistoryItemByType: u, setSlideReady: m } = (0, h.uM)();
    o.useEffect(() => {
        m(!1);
    }, [d?.type, m]);
    let p = o.useCallback(() => {
        m(!0);
    }, [m]);
    if (null == d) return null;
    let A = u(h.Wy.LIST),
        f = u(h.Wy.APPLICATION);
    return (0, r.jsxs)(c.t, {
        activeSlide: d.type,
        width: 500,
        onSlideReady: p,
        children: [
            (0, r.jsx)(c.q, {
                id: h.Wy.HOME,
                children: (0, r.jsx)("div", {
                    className: lK.xD,
                    style: lq,
                    children: (0, r.jsx)(lM, {
                        isScrollCloseToBottom: a,
                        setScroller: s,
                        context: t,
                        entrypoint: n,
                        searchQuery: l,
                        setSearchQuery: i,
                    }),
                }),
            }),
            (0, r.jsx)(c.q, {
                id: h.Wy.LIST,
                children: (0, r.jsx)("div", {
                    className: lK.xD,
                    style: lq,
                    children:
                        null != A &&
                        (0, r.jsx)(lX, {
                            context: t,
                            entrypoint: n,
                            title: A.title,
                            look: A.look,
                            items: A.items,
                            sectionName: A.sectionName,
                            sectionOverallPosition: A.sectionOverallPosition,
                        }),
                }),
            }),
            (0, r.jsx)(c.q, {
                id: h.Wy.APPLICATION,
                children: (0, r.jsx)("div", {
                    className: lK.xD,
                    style: lq,
                    children:
                        null != f &&
                        (0, r.jsx)(tk, { context: t, application: f.application, sectionName: f.sectionName }),
                }),
            }),
        ],
    });
}
