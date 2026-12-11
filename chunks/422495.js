(l.d(t, { default: () => ld }), l(321073));
var n = l(477900),
    a = l(582128),
    i = l(731738),
    s = l(935462),
    r = l(430690),
    d = l(964486),
    u = l(149468),
    o = l(915089),
    c = l(913379),
    m = l(923531),
    h = l(17372),
    x = l(369053),
    g = l(2110),
    p = l(826059),
    _ = l(765178),
    v = l(534514),
    b = l(815021),
    j = l(683071),
    A = l(235986),
    f = l(46054),
    N = l(834981),
    S = l(840387),
    y = l(403362),
    E = l(478437),
    T = l(873298),
    I = l(253932),
    C = l(146587);
let k = {
    getTitle: () => C.intl.string(C.t.vJOqMB),
    getDisabledTitle: () => C.intl.string(C.t["B5ZvY+"]),
    getDescription: () => C.intl.string(C.t["43UEUh"]),
    eligibleReportSubtypes: [h.TS.SUB_SPAM],
    eligibleChannelTypes: [E.r.DM, E.r.GROUP_DM],
    onApply: () => I.he.updateSetting(T.he.NON_FRIENDS),
    predicate: () => I.he.getSetting() === T.he.DISABLED,
};
var M = l(444802);
let R = {
    getTitle: () => C.intl.string(C.t.RVX1zT),
    getDisabledTitle: () => C.intl.string(C.t.SYkEBi),
    getDescription: () => C.intl.string(C.t.aqlmp8),
    eligibleReportSubtypes: [h.TS.SUB_GORE, h.TS.SUB_GLORIFYING_VIOLENCE],
    onApply: () =>
        (0, M.qY)(
            (function () {
                let { goreContentGuilds: e, goreContentFriendDm: t, goreContentNonFriendDm: l } = (0, M.T4)(),
                    n = {};
                return (
                    e === T.TO.SHOW && (n.goreContentGuilds = T.TO.BLUR),
                    t === T.TO.SHOW && (n.goreContentFriendDm = T.TO.BLUR),
                    l === T.TO.SHOW && (n.goreContentNonFriendDm = T.TO.BLUR),
                    n
                );
            })(),
        ),
    predicate: () => {
        let { goreContentGuilds: e, goreContentFriendDm: t, goreContentNonFriendDm: l } = (0, M.T4)();
        return e === T.TO.SHOW || t === T.TO.SHOW || l === T.TO.SHOW;
    },
};
var D = l(632119);
let O = {
        getTitle: () => C.intl.string(C.t["Gtck/t"]),
        getDisabledTitle: () => C.intl.string(C.t.E6UmXa),
        getDescription: () => C.intl.string(C.t.jcRSp6),
        eligibleReportSubtypes: [
            h.TS.SUB_CSAM,
            h.TS.SUB_LOLI,
            h.TS.SUB_NCP,
            h.TS.SUB_SEXUALLY_DEGRADING_CONTENT,
            h.TS.SUB_UNSOLICITED_PORN,
        ],
        onApply: () =>
            (0, D.Jz)(
                (function () {
                    let {
                            explicitContentGuilds: e,
                            explicitContentFriendDm: t,
                            explicitContentNonFriendDm: l,
                        } = (0, D.C$)(),
                        n = {};
                    return (
                        e === T.TO.SHOW && (n.explicitContentGuilds = T.TO.BLUR),
                        t === T.TO.SHOW && (n.explicitContentFriendDm = T.TO.BLUR),
                        l === T.TO.SHOW && (n.explicitContentNonFriendDm = T.TO.BLUR),
                        n
                    );
                })(),
            ),
        predicate: () => {
            let { explicitContentGuilds: e, explicitContentFriendDm: t, explicitContentNonFriendDm: l } = (0, D.C$)();
            return e === T.TO.SHOW || t === T.TO.SHOW || l === T.TO.SHOW;
        },
    },
    w = {
        [h.Wb.SAFETY_DM_SPAM_FILTER]: k,
        [h.Wb.SAFETY_SC_FILTERS_SEXUAL_MEDIA]: O,
        [h.Wb.SAFETY_SC_FILTERS_GRAPHIC_MEDIA]: R,
    };
var L = l(825484),
    G = l(43990),
    U = l(964079);
let P = (e) => {
    let t,
        {
            button: l,
            submitting: a,
            disableNext: i,
            onClick: r,
            canNavigateBack: d,
            onBackClicked: u,
            isModeratorReport: o,
            className: c,
        } = e,
        m = null != l && "cancel" !== l.type,
        h = d && l?.type !== "done";
    if (!(m || h)) return null;
    let x = C.intl.string(C.t.i4jeWR);
    return (
        l?.type === "submit"
            ? ((t = "critical-primary"), (x = o ? C.intl.string(U.default.ZUyreS) : C.intl.string(C.t["G+vU89"])))
            : l?.type === "next"
              ? (x = C.intl.string(C.t.PDTjLN))
              : l?.type === "cancel" && ((x = C.intl.string(C.t["ETE/oC"])), (t = "secondary")),
        (0, n.jsx)(s.jl, {
            "data-migration-pending": !0,
            direction: A.A.Direction.HORIZONTAL,
            className: c,
            children: (0, n.jsxs)(L.e, {
                fullWidth: !0,
                children: [
                    h &&
                        (0, n.jsx)(G.$, {
                            onClick: u,
                            variant: "secondary",
                            disabled: a,
                            text: C.intl.string(C.t["13/7kX"]),
                        }),
                    m &&
                        (0, n.jsx)(G.$, {
                            onClick: function () {
                                null != l && r(l);
                            },
                            variant: t,
                            disabled: a || i,
                            text: x,
                        }),
                ],
            }),
        })
    );
};
var B = l(855986),
    V = l(834730),
    H = l(692617),
    W = l(573435),
    F = l(973172),
    z = l(712440),
    $ = l(733110),
    K = l(186272),
    Q = l(661191),
    Y = l(948492),
    q = l(532406);
let J = (e) => {
    let { entry: t } = e,
        { name: l } = t,
        i = (0, B.bG)([$.A], () => $.A.getNewestTokenForApplication(t.id)),
        s = t.getIconURL(40) ?? q,
        r = (0, F.A)({ application: t }),
        d = a.useRef(!1);
    a.useEffect(() => {
        d.current || (z.A.fetch(), (d.current = !0));
    }, []);
    let u = null != i ? Q.default.extractTimestamp(i.id) : void 0;
    return (0, n.jsxs)("div", {
        className: Y.kL,
        children: [
            (0, n.jsx)(v.D, { className: Y.wx, variant: "heading-xs/medium", children: C.intl.string(C.t["aYfK/w"]) }),
            (0, n.jsx)("div", {
                className: Y.vU,
                children: (0, n.jsxs)("div", {
                    className: Y.qi,
                    children: [
                        (0, n.jsx)(W.Ay, {
                            mask: W.Ay.Masks.AVATAR_DEFAULT,
                            width: 40,
                            height: 40,
                            className: Y.VE,
                            children: (0, n.jsx)("img", { src: s, alt: "", className: Y.Z2 }),
                        }),
                        (0, n.jsxs)("div", {
                            className: Y.FS,
                            children: [
                                (0, n.jsx)(V.E, { color: "text-strong", variant: "body-md/medium", children: l }),
                                r.length > 0
                                    ? (0, n.jsxs)(n.Fragment, {
                                          children: [
                                              (0, n.jsx)(V.E, {
                                                  color: "text-default",
                                                  variant: "body-md/normal",
                                                  children: (0, K.A)(r.length),
                                              }),
                                              (0, n.jsx)(H.A, { className: Y.uM, guilds: r, maxGuilds: 6 }),
                                          ],
                                      })
                                    : (0, n.jsxs)(n.Fragment, {
                                          children: [
                                              (0, n.jsx)(V.E, {
                                                  color: "text-default",
                                                  variant: "body-md/normal",
                                                  children: t.bot?.tag,
                                              }),
                                              null != u &&
                                                  (0, n.jsx)(V.E, {
                                                      color: "text-default",
                                                      variant: "body-md/normal",
                                                      children: C.intl.formatToPlainString(C.t.C9rUO8, {
                                                          authorizedAt: u,
                                                      }),
                                                  }),
                                          ],
                                      }),
                            ],
                        }),
                    ],
                }),
            }),
        ],
    });
};
var Z = l(49229),
    X = l(440121),
    ee = l(632738),
    et = l(734057),
    el = l(994500),
    en = l(562153),
    ea = l(652215);
let ei = (e) => {
    let { user: t, channelId: l, reportId: i, reportType: s } = e,
        r = (0, B.bG)([el.A], () => el.A.isBlocked(t.id), [t.id]),
        d = (0, B.bG)([et.A], () => et.A.getChannel(l), [l]),
        o = a.useMemo(() => en.Ay.getName(d?.guild_id, d?.id, t), [d, t]),
        c = a.useCallback(() => {
            (u.Ay.trackWithMetadata(ea.HAw.IAR_BLOCK_USER_BUTTON_CLICKED, { other_user_id: t.id, report_id: i }),
                Z.A.blockUser(t.id, { location: "ReportMenuBlockUser-iOS" }, l).then(() => {
                    X.A.showBlockSuccessToast(t.id, l);
                }));
        }, [t, i, l]);
    return (0, n.jsx)(ee.PQ, {
        title: C.intl.formatToPlainString(C.t["Q1o/f3"], { username: o }),
        description: C.intl.string(C.t.G08MKu),
        buttonText: r ? C.intl.string(C.t.ot2tSp) : C.intl.string(C.t["l+7PZY"]),
        buttonDisabled: r,
        onButtonPress: c,
        buttonVariant: "application" === s.name && r ? "secondary" : "critical-primary",
    });
};
var es = l(435558),
    er = l(4498);
let ed = (e) => {
    let t = (0, es.flatMap)(e.history, (e) => {
        let {
                destination: [t],
                multiSelect: l,
            } = e,
            n = [null, null],
            a = Object.values(l?.state ?? {});
        return (a.length > 0 && (n[0] = a.join(", ")), "" !== t && (n[1] = t), n);
    }).filter((e) => null != e);
    return 0 === t.length
        ? null
        : (0, n.jsxs)("div", {
              className: er.kL,
              children: [
                  (0, n.jsx)(v.D, {
                      className: er.MR,
                      color: "text-default",
                      variant: "heading-xs/semibold",
                      children: e.isModeratorReport ? C.intl.string(U.default["6mx/DP"]) : C.intl.string(C.t["+3V9Tp"]),
                  }),
                  t.map((e, t) =>
                      (0, n.jsxs)(
                          "div",
                          {
                              className: er.P,
                              children: [
                                  (0, n.jsx)("div", { className: er.RL }),
                                  (0, n.jsx)(V.E, { variant: "body-md/normal", className: er.b, children: e }),
                              ],
                          },
                          `${e}+${t}`,
                      ),
                  ),
              ],
          });
};
var eu = l(503698),
    eo = l.n(eu),
    ec = l(939249),
    em = l(865116),
    eh = l(147925),
    ex = l(152673),
    eg = l(169535);
let ep = (e) => {
        let { child: t, onClick: l, nodeMap: a } = e,
            [i, s] = t,
            r = (0, B.bG)([em.Ay], () => em.Ay.get("iar_show_report_sub_type_labels")),
            d = a[s],
            u = d?.report_type;
        return (0, n.jsxs)(ec.D, {
            className: eo()(eg.Zm, ex.lD),
            onClick: () => l(t),
            children: [
                (0, n.jsxs)("div", {
                    className: eg.OH,
                    children: [
                        (0, n.jsx)(V.E, { className: eg.ix, variant: "body-md/normal", children: i }),
                        r &&
                            null != u &&
                            (0, n.jsx)(V.E, {
                                className: eg.Z$,
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: u,
                            }),
                    ],
                }),
                (0, n.jsx)(eh.A, { className: eg._2, direction: eh.A.Directions.RIGHT }),
            ],
        });
    },
    e_ = (e) => {
        let {
            node: { children: t },
            onSelectChild: l,
            nodeMap: a,
        } = e;
        if (null == t || 0 === t.length) return null;
        let i = t.map((e) => {
            let [t, i] = e;
            return (0, n.jsx)(ep, { child: e, onClick: l, nodeMap: a }, `${t}+${i}`);
        });
        return (0, n.jsx)("div", { className: ex.E8, children: i });
    };
(l(323874), l(14289), l(35956));
var ev = l(331322),
    eb = l(95477),
    ej = l(478676),
    eA = l.n(ej),
    ef = l(28863);
let eN = {
    ...eA().defaultRules.link,
    react: function (e, t, l) {
        return (0, n.jsx)(ef.Anchor, { href: e.target, target: "_blank", children: t(e.content, l) });
    },
};
var eS = l(210153),
    ey = l(221851);
let eE = ["cdn.discordapp.com", "media.discordapp.net"],
    eT = /^(?:localhost|127\.0\.0\.1|\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})$/,
    eI = (0, y.m6)()
        ? /^https?:\/\/(?:(?:ptb\.|canary\.)?discord(?:app)?\.com|localhost(?::\d+)?|\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}(?::\d+)?)\/channels\/(?:@me|\d+)\/\d+\/\d+$/
        : /^https:\/\/(?:ptb\.|canary\.)?discord(?:app)?\.com\/channels\/(?:@me|\d+)\/\d+\/\d+$/;
function eC(e) {
    try {
        return (new URL(e), !0);
    } catch {
        return !1;
    }
}
function ek(e) {
    return (
        "" !== e &&
        !!eC(e) &&
        !(function (e) {
            try {
                let t = new URL(e);
                if (eE.some((e) => t.hostname === e) || ((0, y.m6)() && eT.test(t.hostname))) return !0;
                return !1;
            } catch {
                return !1;
            }
        })(e)
    );
}
let eM = (e) => {
        let {
                data: { title: t, subtitle: l, placeholder: i, message_link_title: s, message_link_placeholder: r },
                onChange: d,
                initialContentUrl: u,
                initialMessageUrl: o,
                isRequired: c,
            } = e,
            m = a.useMemo(() => f.A.reactParserFor({ ...f.A.defaultRules, link: eN }), []),
            [h, x] = a.useState(""),
            [g, p] = a.useState(""),
            [_, v] = a.useState(null),
            [b, j] = a.useState(null),
            [A, N] = a.useState(!1);
        a.useEffect(() => {
            (x(u?.value ?? ""), p(o?.value ?? ""), u?.value != null && "" !== u.value && N(ek(u.value)));
        }, [u, o]);
        let S = a.useCallback(
                (e) => {
                    if ((x(e), "" === e)) {
                        (v(null), N(!1), p(""), j(null), d({ value: e, isValid: !1 }));
                        return;
                    }
                    if (!eC(e)) {
                        (v(C.intl.string(C.t["24xrGb"])), N(!1), p(""), j(null), d({ value: e, isValid: !1 }));
                        return;
                    }
                    let t = ek(e);
                    (N(t),
                        v(null),
                        t
                            ? "" === g
                                ? d({ value: e, isValid: !1 })
                                : eI.test(g)
                                  ? d({ value: e, isValid: !0 }, { value: g, isValid: !0 })
                                  : d({ value: e, isValid: !1 }, { value: g, isValid: !1 })
                            : (p(""), j(null), d({ value: e, isValid: !0 })));
                },
                [d, g],
            ),
            y = a.useCallback(
                (e) => {
                    if ((p(e), "" === e || !eI.test(e))) {
                        (j(C.intl.string(C.t["24xrGb"])), d({ value: h, isValid: !1 }, { value: e, isValid: !1 }));
                        return;
                    }
                    (j(null), d({ value: h, isValid: !0 }, { value: e, isValid: !0 }));
                },
                [d, h],
            );
        return (0, n.jsxs)("div", {
            children: [
                (0, n.jsxs)(ev.B, {
                    gap: 16,
                    children: [
                        (0, n.jsxs)("div", {
                            className: ey.QB,
                            children: [
                                null != t &&
                                    (0, n.jsx)("div", {
                                        className: ey.QB,
                                        children: (0, n.jsxs)(V.E, {
                                            variant: "body-md/medium",
                                            color: "text-strong",
                                            children: [t, c && (0, n.jsx)("span", { className: eS.m, children: "*" })],
                                        }),
                                    }),
                                (0, n.jsx)(eb.k, { onChange: S, value: h, error: _, placeholder: i, autoFocus: !0 }),
                            ],
                        }),
                        A &&
                            null != s &&
                            (0, n.jsxs)("div", {
                                className: ey.QB,
                                children: [
                                    (0, n.jsx)("div", {
                                        className: ey.QB,
                                        children: (0, n.jsxs)(V.E, {
                                            variant: "body-md/medium",
                                            color: "text-strong",
                                            children: [s, c && (0, n.jsx)("span", { className: eS.m, children: "*" })],
                                        }),
                                    }),
                                    (0, n.jsx)(eb.k, { onChange: y, value: g, error: b, placeholder: r }),
                                ],
                            }),
                    ],
                }),
                null != l && (0, n.jsx)(V.E, { variant: "body-xs/normal", children: m(l) }),
            ],
        });
    },
    eR = (e) => {
        let { element: t, onChange: l, state: i } = e,
            s = t.name,
            r = `${t.name}_message_link`,
            d = a.useCallback(
                (e, t) => {
                    null != t ? l(s, e.value, e.isValid && t.isValid, r, t.value) : l(s, e.value, e.isValid, r, void 0);
                },
                [l, s, r],
            );
        return (0, n.jsx)(eM, {
            data: t.data,
            onChange: d,
            initialContentUrl: i?.[s],
            initialMessageUrl: i?.[r],
            isRequired: t.should_submit_data,
        });
    };
var eD = l(890497),
    eO = l(956956);
let ew = (e) => {
    let { element: t, onChange: l, state: i } = e,
        s = t.name,
        { title: r, options: d } = t.data,
        u = i?.[s]?.value ?? void 0,
        [o, c] = a.useState(u);
    a.useEffect(() => {
        c(u);
    }, [u]);
    let m = a.useMemo(
            () =>
                d
                    .map((e) => {
                        let t = e.label;
                        try {
                            t = (0, eO.Gw)(e.value);
                        } catch {}
                        return { id: e.id ?? e.value, value: e.value, label: t };
                    })
                    .sort((e, t) => e.label.localeCompare(t.label)),
            [d],
        ),
        h = a.useCallback(
            (e) => {
                null != e && (c(e), l(s, e));
            },
            [l, s],
        );
    return (0, n.jsx)("div", {
        className: ey.QB,
        children: (0, n.jsx)(eD.Z, {
            label: r,
            value: o,
            required: t.should_submit_data,
            onSelectionChange: h,
            options: m,
            selectionMode: "single",
            maxOptionsVisible: 4,
            fullWidth: !0,
        }),
    });
};
var eL = l(933958),
    eG = l(988534);
let eU = (e) => {
    let { application: t, reportId: l } = e,
        [i, s] = a.useState(!1),
        r = (0, B.bG)([$.A], () => $.A.getNewestTokenForApplication(t.id));
    a.useEffect(() => {
        null != r && s(!0);
    }, [r]);
    let d = a.useRef(!1);
    a.useEffect(() => {
        d.current || (z.A.fetch(), (d.current = !0));
    }, []);
    let o = (0, B.bG)([eL.Ay], () => eL.Ay.getSelfEmbeddedActivities()),
        c = a.useCallback(() => {
            if (
                (s(!1),
                u.Ay.trackWithMetadata(ea.HAw.IAR_DEAUTHORIZE_APP_BUTTON_CLICKED, {
                    application_id: t.id,
                    report_id: l,
                }),
                null == r)
            )
                return;
            z.A.delete(r.id);
            let e = o.get(t.id);
            null != e && (0, eG.d)({ location: e.location, applicationId: t.id, showFeedback: !1 });
        }, [t.id, r, o, l]);
    return null == t
        ? null
        : (0, n.jsx)(ee.PQ, {
              title: C.intl.string(C.t.ygG62M),
              description: C.intl.string(C.t.S51EKg),
              buttonText: i ? C.intl.string(C.t.xXpoGV) : C.intl.string(C.t.JsiUnL),
              buttonDisabled: !i,
              onButtonPress: c,
              buttonVariant: i ? "critical-primary" : "secondary",
          });
};
var eP = l(138399),
    eB = l(596344),
    eV = l(576705);
let eH = (e) => {
    let { message: t, reportId: l } = e,
        [i, s] = a.useState(!1),
        r = (0, B.bG)([eB.A], () => null != eB.A.getMessage(t.getChannelId(), t.id), [t]),
        [d] = a.useState(r),
        o = i || (d && !r),
        c = a.useCallback(() => {
            (s(!0),
                u.Ay.trackWithMetadata(ea.HAw.IAR_DELETE_MESSAGE_BUTTON_CLICKED, { report_id: l }),
                eP.A.deleteMessage(t.getChannelId(), t.id));
        }, [t, l]),
        m = a.useMemo(() => {
            let e = et.A.getChannel(t.getChannelId());
            return (
                null != e &&
                e.type !== ea.rbe.DM &&
                e.type !== ea.rbe.GROUP_DM &&
                eV.A.canWithPartialContext(ea.xBc.MANAGE_MESSAGES, { channelId: e.id })
            );
        }, [t]);
    return null != t && m
        ? (0, n.jsx)(ee.PQ, {
              title: C.intl.string(C.t.c9BHL9),
              description: C.intl.string(C.t.dK8S0w),
              buttonText: o ? C.intl.string(C.t.f3pnLL) : C.intl.string(C.t.ch2xbt),
              buttonDisabled: o,
              buttonVariant: "critical-primary",
              onButtonPress: c,
          })
        : null;
};
var eW = l(691885);
let eF = (e) => {
        let { element: t, onChange: l, initialOption: i } = e,
            [s, r] = a.useState("");
        a.useEffect(() => {
            r(i ?? "");
        }, [i]);
        let d = t.name,
            { title: u, options: o } = t.data,
            c = a.useMemo(() => o.map((e) => ({ ...e, id: e.id ?? e.value })), [o]),
            m = a.useCallback(
                (e) => {
                    null != e && (r(e), l(e));
                },
                [l],
            );
        return (0, n.jsx)(
            "div",
            {
                className: ey.QB,
                children: (0, n.jsx)(eW.l, {
                    label: u,
                    value: s,
                    required: t.should_submit_data,
                    onSelectionChange: m,
                    options: c,
                    selectionMode: "single",
                    fullWidth: !0,
                }),
            },
            d,
        );
    },
    ez = (e) => {
        let { elements: t, onChange: l, state: a } = e,
            i = t.map((e) => {
                let t = e.name;
                return (0, n.jsx)(
                    eF,
                    { element: e, initialOption: a?.[t]?.value ?? void 0, onChange: (e) => l(t, e) },
                    t,
                );
            });
        return (0, n.jsx)("div", { children: i });
    };
var e$ = l(509434),
    eK = l(975807),
    eQ = l(601576);
let eY = (e) => {
    let {
        data: { url: t, link_text: l, link_description: a, is_localized: i },
    } = e;
    return i
        ? (0, n.jsxs)(ec.D, {
              role: "link",
              className: eo()(eQ.$J, ex.lD),
              onClick: function () {
                  (0, eK.A)(t);
              },
              children: [
                  (0, n.jsxs)("div", {
                      className: eQ.xU,
                      children: [
                          (0, n.jsx)(V.E, { className: eQ.__invalid_linkText, variant: "body-md/normal", children: l }),
                          null != a &&
                              "" !== a &&
                              (0, n.jsx)(V.E, { variant: "body-md/normal", color: "text-muted", children: a }),
                      ],
                  }),
                  (0, n.jsx)(e$.LinkExternalSmallIcon, { size: "sm", color: "currentColor", className: eQ.wP }),
              ],
          })
        : null;
};
function eq(e) {
    let { elements: t } = e;
    if (
        null == t ||
        0 === t.length ||
        null ==
            t.find((e) => {
                let { data: t } = e;
                return t.is_localized;
            })
    )
        return null;
    let l = t.map((e, t) => {
            let { data: l } = e;
            return (0, n.jsx)(eY, { data: l }, `external-link+${t}`);
        }),
        a = t.some((e) => {
            let { data: t } = e;
            return t.is_header_hidden;
        });
    return (0, n.jsxs)("div", {
        className: eo()(eQ.nV, ex.E8),
        children: [
            !a &&
                (0, n.jsx)(v.D, {
                    variant: "heading-xs/medium",
                    color: "text-default",
                    className: eQ.wx,
                    children: C.intl.string(C.t.hvVgAZ),
                }),
            l,
        ],
    });
}
var eJ = l(103557);
let eZ = (e) => {
        let {
                data: {
                    title: t,
                    subtitle: l,
                    description: i,
                    placeholder: s,
                    rows: r,
                    character_limit: d,
                    pattern: u,
                },
                onChange: o,
                initialText: c,
                isRequired: m,
            } = e,
            h = a.useMemo(() => f.A.reactParserFor({ ...f.A.defaultRules, link: eN }), []),
            [x, g] = a.useState(""),
            [p, _] = a.useState(null);
        a.useEffect(() => {
            g(c?.value ?? "");
        }, [c]);
        let v = a.useCallback(
            (e) => {
                let t = null == u || new RegExp(u).test(e);
                (g(e), _(t || "" === e ? null : C.intl.string(C.t["24xrGb"])), o({ value: e, isValid: t }));
            },
            [o, u],
        );
        return (0, n.jsxs)("div", {
            children: [
                (0, n.jsxs)("div", {
                    className: ey.QB,
                    children: [
                        null != t &&
                            (0, n.jsxs)(V.E, {
                                variant: "body-md/medium",
                                color: "text-strong",
                                children: [t, m && (0, n.jsx)("span", { className: eS.m, children: "*" })],
                            }),
                        null != i &&
                            (0, n.jsx)("div", {
                                className: ey.a5,
                                children: (0, n.jsx)(V.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: i,
                                }),
                            }),
                    ],
                }),
                1 === r
                    ? (0, n.jsx)(eb.k, { maxLength: d, onChange: v, value: x, error: p, placeholder: s })
                    : (0, n.jsx)(eJ.f, { maxLength: d, onChange: v, value: x, error: p, rows: r, placeholder: s }),
                null != l &&
                    (0, n.jsx)("div", {
                        className: ey.a5,
                        children: (0, n.jsx)(V.E, { variant: "body-xs/normal", color: "text-muted", children: h(l) }),
                    }),
            ],
        });
    },
    eX = (e) => {
        let { elements: t, onChange: l, state: a } = e,
            i = t.map((e) => {
                let t = e.name;
                return (0, n.jsx)(
                    eZ,
                    {
                        data: e.data,
                        onChange: (e) => l(t, e.value, e.isValid),
                        initialText: a?.[t] ?? void 0,
                        isRequired: e.should_submit_data,
                    },
                    t,
                );
            });
        return (0, n.jsx)("div", { className: eS.k, children: i });
    };
var e0 = l(682163),
    e1 = l(71393),
    e3 = l(458068);
let e4 = (e) => {
    let { entry: t } = e,
        l = et.A.getChannel(t.channelId);
    if (null == l) return null;
    let a = e1.A.getGuild(l.guild_id);
    return null == a
        ? null
        : (0, n.jsxs)("div", {
              className: e3.kL,
              children: [
                  (0, n.jsx)(v.D, {
                      className: e3.wx,
                      variant: "heading-xs/medium",
                      children: C.intl.string(C.t.nTe4HC),
                  }),
                  (0, n.jsxs)("div", {
                      className: e3.bo,
                      children: [
                          (0, n.jsxs)("div", {
                              className: e3.mo,
                              children: [
                                  (0, n.jsx)(e0.Ay, { guild: a, size: e0.Ay.Sizes.MINI, className: e3.xG }),
                                  (0, n.jsx)(V.E, {
                                      color: "text-default",
                                      variant: "body-sm/normal",
                                      children: a.name,
                                  }),
                              ],
                          }),
                          (0, n.jsx)(V.E, { variant: "body-md/semibold", color: "text-strong", children: t.name }),
                      ],
                  }),
              ],
          });
};
var e8 = l(486020),
    e2 = l(695451);
let e9 = (e) => {
    let { entry: t } = e,
        { id: l, icon: a, name: i } = t,
        s = e8.Ay.getGuildIconURL({ id: l, icon: a, size: 32 }) ?? void 0;
    return (0, n.jsxs)("div", {
        className: e2.kL,
        children: [
            (0, n.jsx)(v.D, { className: e2.wx, variant: "heading-xs/medium", children: C.intl.string(C.t.nTe4HC) }),
            (0, n.jsx)("div", {
                className: e2.bo,
                children: (0, n.jsxs)("div", {
                    className: e2.OA,
                    children: [
                        (0, n.jsx)(W.Ay, {
                            mask: W.Ay.Masks.SQUIRCLE,
                            width: 32,
                            height: 32,
                            className: e2.$d,
                            children: (0, n.jsx)("img", { src: s, alt: "", className: e2.$f }),
                        }),
                        (0, n.jsx)(V.E, { color: "text-default", variant: "body-sm/normal", children: i }),
                    ],
                }),
            }),
        ],
    });
};
var e5 = l(120337);
let e7 = (e) => {
    let { guild: t } = e;
    return (0, n.jsxs)("div", {
        className: e5.kL,
        children: [
            (0, n.jsx)(v.D, { className: e5.wx, variant: "heading-xs/medium", children: C.intl.string(C.t["0ox7Hq"]) }),
            (0, n.jsx)("div", {
                className: e5.bo,
                children: (0, n.jsxs)("div", {
                    className: e5.OA,
                    children: [
                        (0, n.jsx)("div", {
                            className: e5.$f,
                            children: (0, n.jsx)(e0.Ay, { guild: t, size: e0.Ay.Sizes.LARGE }),
                        }),
                        (0, n.jsx)("div", {
                            children: (0, n.jsx)(V.E, {
                                variant: "body-md/semibold",
                                color: "text-strong",
                                children: t.name,
                            }),
                        }),
                    ],
                }),
            }),
        ],
    });
};
var e6 = l(285496);
let te = (e) => {
    let { event: t } = e,
        l = (0, B.bG)([e1.A], () => e1.A.getGuild(t.guild_id));
    return null == l
        ? null
        : (0, n.jsxs)("div", {
              className: e6.kL,
              children: [
                  (0, n.jsx)(v.D, {
                      className: e6.wx,
                      variant: "heading-xs/medium",
                      children: C.intl.string(C.t.SDTOL7),
                  }),
                  (0, n.jsxs)("div", {
                      className: e6.bo,
                      children: [
                          (0, n.jsxs)("div", {
                              className: e6.OA,
                              children: [
                                  (0, n.jsx)(e0.Ay, { guild: l, size: e0.Ay.Sizes.MINI, className: e6.$f }),
                                  (0, n.jsx)(V.E, {
                                      color: "text-default",
                                      variant: "body-sm/normal",
                                      children: l.name,
                                  }),
                              ],
                          }),
                          (0, n.jsx)(V.E, { variant: "body-md/semibold", color: "text-strong", children: t.name }),
                      ],
                  }),
              ],
          });
};
var tt = l(101405);
let tl = (e) => {
        let {
                node: { header: t, subheader: l, button: i },
                isModeratorReport: s,
                isTidaReport: r = !1,
                hideTitle: d = !1,
            } = e,
            u = i?.type === "submit",
            o = a.useMemo(() => f.A.reactParserFor({ ...f.A.defaultRules, link: eN }), []);
        return (0, n.jsxs)("div", {
            className: tt.N,
            children: [
                d || null == t || "" === t
                    ? null
                    : (0, n.jsx)(v.D, { variant: "heading-lg/semibold", color: "text-strong", children: t }),
                null != l && "" !== t
                    ? (0, n.jsx)(V.E, {
                          variant: "body-md/normal",
                          color: "text-subtle",
                          className: tt.m,
                          children: o(l),
                      })
                    : null,
                u &&
                    !s &&
                    !r &&
                    (0, n.jsx)(V.E, { variant: "body-sm/normal", children: C.intl.format(C.t.Q0tSKT, {}) }),
            ],
        });
    },
    tn = (e) => {
        let { user: t, channelId: l, reportId: i } = e,
            { isIgnored: s, isBlocked: r } = (0, B.cf)(
                [el.A],
                () => ({ isIgnored: el.A.isIgnored(t.id), isBlocked: el.A.isBlocked(t.id) }),
                [t],
            ),
            d = (0, B.bG)([et.A], () => et.A.getChannel(l), [l]),
            o = a.useMemo(() => en.Ay.getName(d?.guild_id, d?.id, t), [d, t]),
            c = a.useCallback(() => {
                (u.Ay.trackWithMetadata(ea.HAw.IAR_IGNORE_USER_BUTTON_CLICKED, { other_user_id: t.id, report_id: i }),
                    Z.A.ignoreUser(t.id, "web_iar_ignore_user_element", l));
            }, [t, i, l]),
            m = a.useMemo(() => s || r, [s, r]);
        return (0, n.jsx)(ee.PQ, {
            title: C.intl.formatToPlainString(C.t.U3yyFs, { username: o }),
            description: C.intl.string(C.t.naWE6W),
            buttonText: m ? C.intl.string(C.t.nDdxOG) : C.intl.string(C.t.ICYEfY),
            buttonDisabled: m,
            onButtonPress: c,
        });
    };
var ta = l(672874);
let ti = (e) => {
        let {
                node: { info: t },
            } = e,
            l = a.useMemo(() => f.A.reactParserFor({ ...f.A.defaultRules, link: eN }), []),
            i = null != t ? l(t) : null;
        return null == i
            ? null
            : (0, n.jsx)("div", {
                  className: ta.e,
                  children: (0, n.jsx)(j.w, { type: "info", message: i, role: "none" }),
              });
    },
    ts = f.A.reactParserFor({ ...f.A.defaultRules, link: eN }),
    tr = (e) => {
        let { element: t } = e,
            { body: l, notice_type: a, visible_when: i } = t.data,
            s = ts(l);
        return null == s ? null : (0, n.jsx)(j.w, { type: a, message: s, role: null != i ? "status" : "none" });
    };
var td = l(314116),
    tu = l(727419);
let to = (e) => {
    let { guildId: t, reportId: l } = e,
        [i, s] = a.useState(!1),
        r = e1.A.getGuild(t),
        d = null != r;
    a.useEffect(() => {
        s(!d);
    }, [d]);
    let o = a.useCallback(() => {
        (s(!0),
            u.Ay.trackWithMetadata(ea.HAw.IAR_LEAVE_GUILD_BUTTON_CLICKED, { guild_id: t, report_id: l }),
            tu.A.leaveGuild(t));
    }, [t, l]);
    return null == r
        ? null
        : (0, n.jsx)(ee.PQ, {
              title: C.intl.string(C.t.cU96ip),
              description: C.intl.formatToPlainString(C.t["26mR6/"], { guildName: r?.name }),
              buttonText: i ? C.intl.string(C.t["9Ak99h"]) : C.intl.string(C.t.F3qExp),
              buttonDisabled: i,
              buttonVariant: "critical-primary",
              onButtonPress: function () {
                  null != r &&
                      (0, td.A)({
                          title: C.intl.formatToPlainString(C.t["1GX6P/"], { name: r.name }),
                          subtitle: C.intl.format(C.t.ZEXC0r, { name: r.name }),
                          confirmText: C.intl.string(C.t.J2TBi3),
                          onConfirm: o,
                      });
              },
          });
};
var tc = l(95362),
    tm = l(387408),
    th = l(763754),
    tx = l(491182),
    tg = l(74096),
    tp = l(549587),
    t_ = l(448368),
    tv = l(538355);
l(838541);
var tb = l(660845);
let tj = (e) => {
    let { message: t } = e,
        l = (0, th.Ay)(t),
        i = (0, B.bG)([et.A], () => et.A.getChannel(t.channel_id)),
        s = a.useMemo(() => (0, tm.A)(t), [t]),
        { content: r } = (0, tv.A)(s, { hideSimpleEmbedContent: !1 }),
        d = I.hH.useSetting(),
        u = a.useCallback(() => {
            let { leadingIcon: e, trailingIcon: l } = (0, t_.o)(t, r, !1, !1, "", {
                leadingIconClass: tb.$r,
                trailingIconClass: tb.$r,
                iconSize: 20,
            });
            return (0, n.jsxs)("div", {
                className: tb.hQ,
                children: [e, (0, n.jsx)(tg.Ay, { message: t, content: r, compact: d }), l],
            });
        }, [t, r, d]);
    return null == i
        ? null
        : (0, n.jsxs)("div", {
              className: tb.kL,
              children: [
                  (0, n.jsx)(v.D, {
                      className: tb.wx,
                      variant: "heading-xs/medium",
                      children: C.intl.string(C.t.iouM3a),
                  }),
                  (0, n.jsx)(tc.Ip, {
                      className: tb.PI,
                      children: (0, n.jsx)(tx.A, {
                          childrenMessageContent: u(),
                          childrenHeader: (0, n.jsx)(tp.Ay, {
                              message: t,
                              channel: i,
                              author: l,
                              guildId: i.guild_id,
                              disableGuildTagProfile: !0,
                          }),
                          disableInteraction: !0,
                          author: l,
                      }),
                  }),
              ],
          });
};
var tA = l(150934),
    tf = l(427831);
let tN = (e) => {
        let { onChange: t, label: l, subtitle: a, selected: i } = e;
        return (0, n.jsx)("div", {
            className: tf.yc,
            children: (0, n.jsx)(tA.S, { checked: i, onChange: t, label: l, description: a }),
        });
    },
    tS = (e) => {
        let { element: t, title: l, state: a, onChange: i } = e;
        if (t?.type !== "checkbox") return null;
        let { data: s } = t;
        return (0, n.jsxs)("div", {
            children: [
                null != l &&
                    (0, n.jsxs)(V.E, {
                        variant: "body-md/medium",
                        color: "text-strong",
                        className: tf.DD,
                        children: [l, t.should_submit_data && (0, n.jsx)("span", { className: tf.mw, children: "*" })],
                    }),
                s.map((e, t) => {
                    let [l, s, r] = e;
                    return (0, n.jsx)(
                        tN,
                        { onChange: () => i(l, s), selected: l in a, label: s, subtitle: r },
                        `${t}+button`,
                    );
                }),
            ],
        });
    };
var ty = l(832712),
    tE = l(543465),
    tT = l(477427);
let tI = (e) => {
    let { user: t, channelId: l, reportId: i } = e,
        s = et.A.getDMFromUserId(t.id),
        r = (0, B.bG)([et.A], () => et.A.getChannel(l), [l]),
        d = a.useMemo(() => en.Ay.getName(r?.guild_id, r?.id, t), [r, t]),
        o = (0, B.bG)([tE.Ay], () => (null == s ? null : tE.Ay.isChannelMuted(null, s))),
        [c, m] = a.useState(o ?? !1),
        h = a.useCallback(() => {
            null != s &&
                (m(!0),
                u.Ay.trackWithMetadata(ea.HAw.IAR_MUTE_USER_BUTTON_CLICKED, { other_user_id: t.id, report_id: i }),
                ty.A.updateChannelOverrideSettings({
                    guildId: null,
                    channelId: s,
                    settings: { muted: !0 },
                    label: tT.fd.Muted,
                }),
                X.A.showMuteSuccessToast(t.id, l));
        }, [s, l, t, i]);
    return (0, n.jsx)(ee.PQ, {
        title: C.intl.formatToPlainString(C.t.TRp5wR, { username: d }),
        description: C.intl.string(C.t["yM/+AJ"]),
        buttonText: c ? C.intl.string(C.t.E8x4Nj) : C.intl.string(C.t.HITUcR),
        buttonDisabled: c,
        onButtonPress: h,
    });
};
var tC = l(771871),
    tk = l(580652);
let tM = (e) => {
    let { element: t, onChange: l, state: i } = e,
        s = t.name,
        { title: r, options: d } = t.data,
        u = i?.[s]?.value ?? void 0,
        [o, c] = a.useState(u);
    a.useEffect(() => {
        c(u);
    }, [u]);
    let m = a.useMemo(() => d.map((e) => ({ name: e.label, value: e.value })), [d]),
        h = a.useCallback(
            (e) => {
                null != e && (c(e), l(s, e));
            },
            [l, s],
        );
    return (0, n.jsxs)("div", {
        children: [
            (0, n.jsxs)(V.E, {
                variant: "body-md/medium",
                color: "text-strong",
                className: tk.P,
                children: [r, t.should_submit_data && (0, n.jsx)("span", { className: tk.m, children: "*" })],
            }),
            (0, n.jsx)(tC.z, { value: o, onChange: h, options: m }),
        ],
    });
};
var tR = l(692612);
function tD(e) {
    let { children: t, title: l } = e;
    return (0, n.jsxs)("div", {
        className: tR.kL,
        children: [
            (0, n.jsx)(v.D, {
                className: tR.wx,
                variant: "body-sm/semibold",
                children: l ?? C.intl.string(C.t["k+QA9N"]),
            }),
            (0, n.jsx)("div", { className: tR.uk, children: t }),
        ],
    });
}
var tO = l(157559),
    tw = l(794967),
    tL = l(309010);
let tG = (e) => {
    let { application: t, reportId: l } = e,
        [i, s] = a.useState(!1),
        [r, d] = a.useState(!1),
        o = (0, B.bG)([tL.Ay, et.A], () => et.A.getChannel(tL.Ay.getChannelId())?.guild_id),
        [c, m] = a.useState(null);
    (a.useEffect(() => {
        null != c && (s(!0), d(!0));
    }, [c]),
        a.useEffect(() => {
            if (null == o) return;
            let e = !1;
            return (
                (async () => {
                    let l = null;
                    try {
                        l = await (0, tw.c)(o);
                    } catch {}
                    if (e || null == l) return;
                    let n = l.find((e) => e.application?.id === t.id);
                    null != n && m(n);
                })(),
                () => {
                    e = !0;
                }
            );
        }, [o, t.id]));
    let h = a.useCallback(() => {
            (d(!1),
                u.Ay.trackWithMetadata(ea.HAw.IAR_REMOVE_APP_BUTTON_CLICKED, {
                    guild_id: o,
                    application_id: t.id,
                    report_id: l,
                }),
                null != o &&
                    null != c &&
                    tu.A.disableIntegration(o, c.id).catch(() => {
                        tO.A.show({ title: C.intl.string(C.t.wYqMmI), body: C.intl.string(C.t.A4Mnst) });
                    }));
        }, [t.id, o, c, l]),
        x = (0, B.bG)([eV.A, e1.A], () => {
            let e = e1.A.getGuild(o);
            if (null == e) return !1;
            let l = eV.A.can(ea.xBc.MANAGE_GUILD, e),
                n = null == t.bot || eV.A.canManageUser(ea.xBc.MANAGE_GUILD, t.bot.id, e);
            return l && n;
        });
    return null != t && null != o && i && x
        ? (0, n.jsx)(ee.PQ, {
              title: C.intl.string(C.t["WV/CsH"]),
              description: C.intl.string(C.t["FlcC+3"]),
              buttonText: r ? C.intl.string(C.t.aCJlq4) : C.intl.string(C.t["6I1F3i"]),
              buttonDisabled: !r,
              onButtonPress: h,
              buttonVariant: r ? "critical-primary" : "secondary",
          })
        : null;
};
var tU = l(123292),
    tP = l(780964),
    tB = l(766075),
    tV = l(633423);
function tH(e) {
    let { title: t, description: l, onButtonClick: i, trackSettingsUpsellsAction: s } = e,
        [r, u] = a.useState(!1);
    return (
        (0, d.Ay)(() => {
            s(x.lJ.SETTINGS_UPSELLS_VIEWED);
        }),
        (0, n.jsx)(ee.PQ, {
            title: t,
            description: l,
            buttonText: r ? C.intl.string(C.t["h+WsPb"]) : C.intl.string(C.t.A8t4Nf),
            buttonDisabled: r,
            onButtonPress: () => {
                (i(), u(!0), s(x.lJ.SETTINGS_UPSELLS_APPLY_CLICKED));
            },
        })
    );
}
function tW(e) {
    var t;
    let { settingsUpsells: l, channelId: i, onModalClose: s, reportId: r, reportType: d, reportSubType: o } = e,
        c = (0, B.bG)([et.A], () => et.A.getChannel(i)),
        m =
            ((t = c?.type),
            a.useMemo(
                () =>
                    l
                        .map((e) => {
                            var l, n;
                            let a;
                            return (
                                (l = e),
                                (n = t),
                                !(function (e, t) {
                                    let { predicate: l, eligibleChannelTypes: n } = e,
                                        a = null == l || l?.() === !0,
                                        i = null == t || null == n || n.includes(t);
                                    return a && i;
                                })((a = w[l]), n)
                                    ? null
                                    : a
                            );
                        })
                        .filter(y.Vq),
                [l, t],
            )),
        h = (0, x.Mw)(d, o, r);
    return 0 === m.length
        ? null
        : (0, n.jsxs)("div", {
              className: tV.kL,
              children: [
                  (0, n.jsx)(v.D, {
                      variant: "body-sm/semibold",
                      className: tV.wx,
                      children: C.intl.string(C.t["1yxTIJ"]),
                  }),
                  (0, n.jsx)("div", {
                      className: tV.uk,
                      children: m.map((e, t) => {
                          let { getTitle: a, getDescription: i, onApply: s } = e;
                          return (0, n.jsx)(
                              tH,
                              { title: a(), description: i(), onButtonClick: s, trackSettingsUpsellsAction: h(l[t]) },
                              t,
                          );
                      }),
                  }),
                  (0, n.jsx)(tU.Q, {
                      text: C.intl.string(C.t.olebGx),
                      onClick: () => {
                          ((0, tB.openUserSettings)(tP.X.MESSAGING_PERMISSIONS_PANEL),
                              s(),
                              u.Ay.trackWithMetadata(ea.HAw.IAR_SETTINGS_UPSELLS_ACTION, {
                                  report_id: r,
                                  report_type: d.name,
                                  report_subtype: o,
                                  action: x.lJ.SETTINGS_UPSELLS_GO_TO_SETTINGS_LINK_CLICKED,
                              }));
                      },
                  }),
              ],
          });
}
var tF = l(858899),
    tz = l(899847);
let t$ = (e) => {
    let { parents: t } = e,
        [l, i] = a.useState(!1),
        s = a.useCallback(() => {
            (0, tz.Xz)()
                .then(() => {
                    ((0, tF.P0)({
                        text: C.intl.formatToPlainString(C.t.wr4IT5, {
                            count: t.length,
                            parent1: t[0].username,
                            parent2: t[1]?.username,
                            parent3: t[2]?.username,
                        }),
                        variant: "success",
                    }),
                        i(!0));
                })
                .catch(() => {
                    X.A.showFailedToast();
                });
        }, [t]);
    if (0 === t.length) return null;
    let r = C.intl.formatToPlainString(C.t.HqyWeO, {
        count: t.length,
        parent1: t[0].username,
        parent2: t[1]?.username,
        parent3: t[2]?.username,
    });
    return (0, n.jsx)(ee.PQ, {
        title: r,
        description: C.intl.string(C.t["5l/hlt"]),
        buttonText: l ? C.intl.string(C.t.ntuuk7) : C.intl.string(C.t["sYdX/H"]),
        buttonDisabled: l,
        onButtonPress: s,
    });
};
var tK = l(737973);
let tQ = (e) => {
    let { stageInstance: t } = e,
        l = e1.A.getGuild(t.guild_id);
    return null == l
        ? null
        : (0, n.jsxs)("div", {
              className: tK.kL,
              children: [
                  (0, n.jsx)(v.D, {
                      className: tK.wx,
                      variant: "heading-xs/medium",
                      children: C.intl.string(C.t.InbJ8x),
                  }),
                  (0, n.jsxs)("div", {
                      className: tK.bo,
                      children: [
                          (0, n.jsxs)("div", {
                              className: tK.OA,
                              children: [
                                  (0, n.jsx)(e0.Ay, { guild: l, size: e0.Ay.Sizes.MINI, className: tK.$f }),
                                  (0, n.jsx)(V.E, {
                                      color: "text-default",
                                      variant: "body-sm/normal",
                                      children: l.name,
                                  }),
                              ],
                          }),
                          (0, n.jsx)(V.E, { variant: "body-md/semibold", color: "text-strong", children: t.topic }),
                      ],
                  }),
              ],
          });
};
var tY = l(810685),
    tq = l(336621);
let tJ = (e) => {
    let { element: t } = e;
    return t?.type !== "success"
        ? null
        : (0, n.jsx)("div", {
              className: tq.t,
              children: (0, n.jsx)(tY.M, { alt: "", ariaHidden: !0, role: "presentation" }),
          });
};
var tZ = l(709531);
function tX(e) {
    let {
            element: {
                data: { header: t, body: l, is_localized: i },
            },
        } = e,
        s = a.useMemo(() => f.A.reactParserFor({ ...f.A.defaultRules, link: eN }), []);
    return i && (null != t || null != l)
        ? (0, n.jsxs)("div", {
              children: [
                  null != t &&
                      (0, n.jsx)(v.D, {
                          variant: "heading-sm/semibold",
                          color: "text-default",
                          className: tZ.w,
                          children: t,
                      }),
                  null != l &&
                      (0, n.jsx)(V.E, {
                          variant: "body-md/normal",
                          color: "text-subtle",
                          className: tZ.r,
                          children: s(l),
                      }),
              ],
          })
        : null;
}
var t0 = l(957565),
    t1 = l(65489);
function t3(e) {
    let {
            element: {
                data: { title: t, body: l, sms: i, is_localized: s },
            },
        } = e,
        [r, d] = a.useState(!1),
        u = a.useRef(f.A.reactParserFor(f.A.defaultRules));
    return s
        ? (0, n.jsxs)("div", {
              className: t1.kL,
              children: [
                  (0, n.jsx)(v.D, {
                      variant: "heading-xs/semibold",
                      color: "text-default",
                      className: t1.wx,
                      children: t,
                  }),
                  (0, n.jsx)(V.E, { variant: "body-sm/normal", className: t1.G3, children: u.current(l) }),
                  (0, n.jsx)("div", {
                      children: (0, n.jsxs)("div", {
                          className: eo()(t1.GH, { [t1.pG]: r }),
                          children: [
                              (0, n.jsx)(V.E, {
                                  variant: "body-md/normal",
                                  selectable: !0,
                                  className: t1.Kk,
                                  children: i,
                              }),
                              (0, n.jsx)("div", {
                                  "data-button-hoisted-classname-wrapper": !0,
                                  className: t1.__invalid_trailingButton,
                                  children: (0, n.jsx)(G.$, {
                                      variant: "secondary",
                                      size: "sm",
                                      text: r ? C.intl.string(C.t.t5VZ88) : C.intl.string(C.t.OpuAlK),
                                      onClick: function () {
                                          (0, t0.C)(i, () => d(!0));
                                      },
                                  }),
                              }),
                          ],
                      }),
                  }),
              ],
          })
        : null;
}
var t4 = l(778712),
    t8 = l(730134),
    t2 = l(243899);
let t9 = (e) => {
    let { user: t } = e;
    return (0, n.jsxs)("div", {
        className: t2.kL,
        children: [
            (0, n.jsx)(v.D, { className: t2.wx, variant: "heading-xs/medium", children: C.intl.string(C.t.Rsth7z) }),
            (0, n.jsx)("div", {
                className: t2.f1,
                children: (0, n.jsxs)("div", {
                    className: t2.eF,
                    children: [
                        (0, n.jsx)(t8.A, { className: t2.Hk, user: t, size: t4._3.SIZE_40 }),
                        (0, n.jsxs)("div", {
                            children: [
                                null != t.globalName &&
                                    (0, n.jsx)(V.E, {
                                        variant: "body-md/semibold",
                                        color: "text-strong",
                                        children: t.globalName,
                                    }),
                                (0, n.jsx)(V.E, {
                                    color: "text-default",
                                    variant: "body-sm/normal",
                                    children: t.username,
                                }),
                            ],
                        }),
                    ],
                }),
            }),
        ],
    });
};
var t5 = l(394727),
    t7 = l(287809),
    t6 = l(818972);
let le = (e) => {
        let { widget: t, userId: l } = e,
            a = (0, B.bG)([t7.default], () => t7.default.getUser(l));
        return null == a
            ? null
            : (0, n.jsxs)("div", {
                  className: t6.k,
                  children: [
                      (0, n.jsx)(v.D, {
                          className: t6.w,
                          variant: "heading-xs/medium",
                          children: C.intl.string(C.t.SpsnDY),
                      }),
                      (0, n.jsx)(t5.u, { widget: t, user: a, allowEditing: !1, disableInteraction: !0 }),
                  ],
              });
    },
    lt = [
        "ignore_users",
        "block_users",
        "leave_guild",
        "leave_voice_call",
        "delete_message",
        "deauthorize_app",
        "share_with_parents",
    ],
    ll = ["user_urf", "message_urf", "guild_urf", "media_takedown"];
function ln(e, t) {
    let { elements: l } = e;
    return l.find((e) => {
        let { type: l } = e;
        return l === t;
    });
}
function la(e) {
    return null != e && "" !== e;
}
function li(e, t) {
    let { elements: l } = e;
    return l.filter((e) => {
        let { type: l } = e;
        return l === t;
    });
}
let ls = (e) => {
    let {
            node: t,
            reportType: l,
            reportSubType: i,
            history: r,
            onSelectChild: d,
            onModalClose: u,
            onSubmit: o,
            onNavigateToNode: c,
            multiSelect: m,
            reportId: y,
            textInput: E,
            initialErrorMessage: T,
            headerId: I,
            isSlideReady: k,
        } = e,
        M = ln(t, "checkbox"),
        R = ln(t, "text_line_resource"),
        D = li(t, "external_link"),
        O = li(t, "free_text"),
        L = li(t, "dropdown"),
        G = ln(t, "country_select"),
        B = ln(t, "inline_notice"),
        V = li(t, "radio_group"),
        H = ln(t, "text"),
        W = ln(t, "content_url_input"),
        F = g.x.REPORT_TO_MOD.has(l.name),
        z = l.name === h.tY.MEDIA_TAKEDOWN,
        [$, K] = a.useState(!1),
        [Q, Y] = a.useState(!1),
        [q, Z] = a.useState(T ?? ""),
        [X, ee] = a.useState(() => ({})),
        [et, el] = a.useState(() => ({})),
        en = a.useRef(null),
        es = a.useRef(null),
        er = a.useRef(null),
        eu = a.useMemo(() => ("message" === l.name ? l.record.channel_id : void 0), [l]),
        eo = a.useCallback(
            (e) => ({
                nodeRef: t.id,
                destination: e,
                textInput: null != O || null != L || null != G || V.length > 0 || null != W ? et : void 0,
                multiSelect: null != M ? { name: M.name, state: X } : void 0,
            }),
            [t, O, L, G, V, W, M, X, et],
        ),
        ec = a.useMemo(
            () =>
                (0, x.ks)(
                    {
                        freeTextElements: O,
                        dropdownElements: L,
                        countrySelectElement: G,
                        radioGroupElements: V,
                        multiSelectElement: M,
                        contentUrlInputElement: W,
                    },
                    { textInput: et, multiSelect: X },
                ),
            [O, L, G, V, M, W, et, X],
        ),
        em = a.useCallback(
            (e, t) => {
                let l = { ...X };
                (e in X ? delete l[e] : (l[e] = t), ee(l));
            },
            [X],
        ),
        eh = a.useCallback(
            function (e, t) {
                let l = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
                    n = arguments.length > 3 ? arguments[3] : void 0,
                    a = arguments.length > 4 ? arguments[4] : void 0,
                    i = { ...et };
                ((i[e] = { value: t, isValid: l }),
                    null != n && (null != a && "" !== a ? (i[n] = { value: a, isValid: l }) : delete i[n]),
                    el(i));
            },
            [et],
        ),
        eg = a.useCallback(
            (e) => {
                d(eo(e));
            },
            [d, eo],
        );
    (a.useEffect(() => {
        (null != m && ee(m), null != E && el(E));
    }, [m, E]),
        a.useEffect(() => {
            null != T && Z(T);
        }, [T]),
        a.useEffect(() => {
            if ("" !== q) {
                let e = setTimeout(() => {
                    let e = en.current?.parentElement;
                    null != e && e.scrollTo({ top: e.scrollHeight, behavior: "smooth" });
                }, 50);
                return () => clearTimeout(e);
            }
        }, [q]),
        a.useEffect(() => {
            if (null != M) {
                let e = M.data;
                if (null != e) for (let [t, l, n, a] of e) a && ee((e) => ({ ...e, [t]: l }));
            }
        }, [M]));
    let ep = a.useCallback(
            (e) => {
                switch (e) {
                    case ea.t02.UNKNOWN_TIDA_CONTENT: {
                        let e = C.intl.string(C.t["2EPoxE"]);
                        (Z(e), c?.("MEDIA_TAKEDOWN_CONTENT_DETAILS", e));
                        break;
                    }
                    case ea.t02.INVALID_SIGNATURE_MISMATCH:
                        Z(C.intl.string(C.t.kXrnQM));
                        break;
                    case ea.t02.INVALID_FORM_BODY:
                        Z(C.intl.string(C.t.VjAAuP));
                        break;
                    default:
                        F ? Z(C.intl.string(U.default.psKFdJ)) : Z(C.intl.string(C.t.h6D8Vy));
                }
            },
            [F, c],
        ),
        ev = a.useCallback(() => {
            let t = ["", e.successNodeId];
            o(eo(t))
                .then(() => {
                    (Z(""), eg(t));
                })
                .catch((e) => {
                    ep(e.body?.code);
                })
                .finally(() => {
                    K(!1);
                });
        }, [e.successNodeId, eo, o, eg, ep]),
        eb = a.useCallback(
            (e) => {
                switch (e.type) {
                    case "done":
                    case "cancel":
                        u();
                        break;
                    case "next":
                        eg(["", e.target]);
                        break;
                    case "submit":
                        (K(!0), ev());
                }
            },
            [u, eg, ev],
        ),
        ej = a.useCallback(
            (e) => {
                if ("Enter" === e.key && !ec && !$ && null != t.button) {
                    let l = e.target;
                    l !== es.current &&
                        l !== en.current &&
                        "BUTTON" !== l.tagName &&
                        "A" !== l.tagName &&
                        "button" !== l.getAttribute("role") &&
                        "link" !== l.getAttribute("role") &&
                        (e.preventDefault(), eb(t.button));
                }
            },
            [ec, $, t.button, eb],
        );
    (a.useEffect(() => {
        let e;
        if (!0 !== k) return;
        if ("" !== q) {
            null != en.current && ((en.current.tabIndex = -1), en.current.focus());
            return;
        }
        if (null != es.current) {
            ((es.current.tabIndex = -1), es.current.focus());
            return;
        }
        let l =
            ((e = ln(t, "text")?.data),
            [
                "" !== t.header ? t.subheader : null,
                t.info,
                e?.is_localized === !0 ? e.header : null,
                e?.is_localized === !0 ? e.body : null,
            ]
                .filter(la)
                .map((e) => (0, p.$)(f.A.parseToAST(e)))
                .join(". "));
        ("" !== l && _.O.announce(l, "polite"), er.current?.focus());
    }, [k, q, t]),
        a.useEffect(() => {
            t.is_auto_submit && !Q && (Y(!0), o(eo(["", t.id])));
        }, [t.is_auto_submit, Q, o, eo, t.id]));
    let eA = a.useMemo(() => {
            var e;
            let t;
            return null != i
                ? ((e = i),
                  (t = []),
                  Object.entries(w).forEach((l) => {
                      let [n, a] = l;
                      (null == a.eligibleReportSubtypes || a.eligibleReportSubtypes.includes(e)) && t.push(n);
                  }),
                  0 === t.length ? null : t)
                : null;
        }, [i]),
        ef = null != ln(t, "ignore_users") && ("message" === l.name || "first_dm" === l.name || "user" === l.name),
        eN = (0, S.Z)(),
        eS = (0, N.GR)(),
        ey = eN && eS.length > 0 && null != ln(t, "share_with_parents"),
        eE = ln(t, "success"),
        eT = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tJ, { element: eE }),
                (0, n.jsx)(tl, { node: t, isModeratorReport: F, isTidaReport: z, hideTitle: !0 }),
                (0, n.jsx)(ti, { node: t }),
            ],
        });
    return (0, n.jsxs)("div", {
        className: ex.kL,
        onKeyDown: ej,
        children: [
            (0, n.jsx)("div", {
                className: ex.U1,
                children:
                    null != t.header && "" !== t.header
                        ? (0, n.jsx)(v.D, {
                              ref: es,
                              variant: "heading-lg/semibold",
                              color: "text-strong",
                              id: I,
                              children: t.header,
                          })
                        : null,
            }),
            (0, n.jsx)("div", { className: ex.b, children: (0, n.jsx)(b.J, { buttonRef: er, onClick: u }) }),
            null == eE &&
                (0, n.jsx)(s.rQ, {
                    "data-migration-pending": !0,
                    separator: !1,
                    direction: A.A.Direction.VERTICAL,
                    className: ex.wx,
                    children: eT,
                }),
            (0, n.jsxs)(s.$m, {
                "data-migration-pending": !0,
                className: ex.rf,
                children: [
                    null != eE && (0, n.jsx)("div", { className: ex.lM, children: eT }),
                    null != R && (0, n.jsx)(t3, { element: R }),
                    null != H && (0, n.jsx)(tX, { element: H }),
                    null != ln(t, "message_preview") &&
                        ("message" === l.name || "first_dm" === l.name || "report_to_mod_message" === l.name) &&
                        (0, n.jsx)(tj, { message: l.record }),
                    null != ln(t, "user_preview") && "user" === l.name ? (0, n.jsx)(t9, { user: l.record }) : null,
                    null != ln(t, "widget_preview") && "widget" === l.name
                        ? (0, n.jsx)(le, { widget: l.widget, userId: l.user_id })
                        : null,
                    null != ln(t, "guild_preview") && "guild" === l.name ? (0, n.jsx)(e7, { guild: l.record }) : null,
                    null != ln(t, "breadcrumbs") && (0, n.jsx)(ed, { isModeratorReport: F, history: r }),
                    (function (e) {
                        let { elements: t } = e;
                        return t.some((e) => {
                            let { type: t } = e;
                            return lt.includes(t);
                        });
                    })(t) &&
                        (0, n.jsxs)(tD, {
                            children: [
                                ef &&
                                    (0, n.jsx)(tn, {
                                        user: "user" === l.name ? l.record : l.record.author,
                                        channelId: eu,
                                        reportId: y,
                                    }),
                                ey && (0, n.jsx)(t$, { parents: eS }),
                                null != ln(t, "block_users") &&
                                    ("message" === l.name ||
                                        "first_dm" === l.name ||
                                        "user" === l.name ||
                                        "report_to_mod_message" === l.name ||
                                        ("application" === l.name && null != l.record.bot)) &&
                                    (0, n.jsx)(ei, {
                                        user:
                                            "application" === l.name
                                                ? l.record.bot
                                                : "user" === l.name
                                                  ? l.record
                                                  : l.record.author,
                                        channelId: eu,
                                        reportId: y,
                                        reportType: l,
                                    }),
                                !ef &&
                                    null != ln(t, "mute_users") &&
                                    ("message" === l.name ||
                                        "first_dm" === l.name ||
                                        "user" === l.name ||
                                        "report_to_mod_message" === l.name) &&
                                    (0, n.jsx)(tI, {
                                        user: "user" === l.name ? l.record : l.record.author,
                                        channelId: eu,
                                        reportId: y,
                                    }),
                                null != ln(t, "delete_message") &&
                                    ("message" === l.name || "report_to_mod_message" === l.name) &&
                                    (0, n.jsx)(eH, { message: l.record, reportId: y }),
                                null != ln(t, "leave_guild") &&
                                    "guild" === l.name &&
                                    (0, n.jsx)(to, { guildId: l.record.id, reportId: y }),
                                null != ln(t, "deauthorize_app") &&
                                    "application" === l.name &&
                                    (0, n.jsx)(eU, { application: l.record, reportId: y }),
                                null != ln(t, "deauthorize_app") &&
                                    "application" === l.name &&
                                    (0, n.jsx)(tG, { application: l.record, reportId: y }),
                            ],
                        }),
                    null != ln(t, "settings_upsells") &&
                        ("message" === l.name || "report_to_mod_message" === l.name) &&
                        null != eA &&
                        (0, n.jsx)(tW, {
                            settingsUpsells: eA,
                            channelId: l.record.channel_id,
                            onModalClose: u,
                            reportId: y,
                            reportType: l,
                            reportSubType: i,
                        }),
                    null != ln(t, "channel_preview") &&
                        "stage_channel" === l.name &&
                        (0, n.jsx)(tQ, { stageInstance: l.record }),
                    null != ln(t, "guild_scheduled_event_preview") &&
                        "guild_scheduled_event" === l.name &&
                        (0, n.jsx)(te, { event: l.record }),
                    null != ln(t, "guild_directory_entry_preview") &&
                        "guild_directory_entry" === l.name &&
                        (0, n.jsx)(e4, { entry: l.record }),
                    null != ln(t, "guild_discovery_preview") &&
                        "guild_discovery" === l.name &&
                        (0, n.jsx)(e9, { entry: l.record }),
                    null != ln(t, "app_preview") && "application" === l.name && (0, n.jsx)(J, { entry: l.record }),
                    null != M && (0, n.jsx)(tS, { element: M, onChange: em, state: X }),
                    ll.includes(l.name) && null != W && (0, n.jsx)(eR, { element: W, onChange: eh, state: et }),
                    ll.includes(l.name) &&
                        null != L &&
                        L.length > 0 &&
                        (0, n.jsx)("div", { children: (0, n.jsx)(ez, { elements: L, onChange: eh, state: et }) }),
                    V.map((e) => (0, n.jsx)(tM, { element: e, onChange: eh, state: et }, e.name)),
                    null != B &&
                        (function (e, t, l) {
                            let { visible_when: n } = e.data;
                            if (null == n) return !0;
                            let a =
                                null != n.element_name
                                    ? t.elements.find((e) => {
                                          let { name: t } = e;
                                          return t === n.element_name;
                                      })
                                    : ln(t, n.element_type);
                            return null != a && l?.[a.name]?.value === n.value;
                        })(B, t, et) &&
                        (0, n.jsx)(tr, { element: B }),
                    null != G && (0, n.jsx)(ew, { element: G, onChange: eh, state: et }),
                    ll.includes(l.name) &&
                        null != O &&
                        O.length > 0 &&
                        (0, n.jsx)(eX, { elements: O, onChange: eh, state: et }),
                    ((null != t.children && t.children.length > 0) || (null != D && D.length > 0)) &&
                        (0, n.jsxs)("div", {
                            className: ex.qI,
                            children: [
                                (0, n.jsx)(e_, { node: t, onSelectChild: eg, nodeMap: e.nodeMap }),
                                null != D && D.length > 0 ? (0, n.jsx)(eq, { elements: D }) : null,
                            ],
                        }),
                    "" !== q
                        ? (0, n.jsx)("div", {
                              ref: en,
                              children: (0, n.jsx)(j.w, { type: "critical", message: q, role: "alert" }),
                          })
                        : null,
                ],
            }),
            (0, n.jsx)(P, {
                button: t.button,
                submitting: $,
                disableNext: ec,
                isModeratorReport: F,
                onClick: eb,
                onBackClicked: e.onNavigateBack,
                canNavigateBack: r.length > 0,
                className: ex.qr,
            }),
        ],
    });
};
var lr = l(543829);
let ld = (e) => {
    let {
            reportType: t,
            menu: l,
            modalProps: g,
            onSubmit: p,
            onNavigate: _,
            emailToken: v,
            isAuthenticated: b = !0,
        } = e,
        j = (0, o.GV)(),
        { nodes: A, root_node_id: f, success_node_id: N, fail_node_id: S } = l,
        [y, E] = a.useState(f),
        [T, I] = a.useState(f),
        [C, k] = a.useState(void 0),
        [M, R] = a.useState(void 0),
        [D, O] = a.useState([]),
        [w, L] = a.useState(void 0),
        [G, U] = a.useState(void 0),
        [P, B] = a.useState(void 0);
    (0, d.Ay)(() => {
        (0, m.VE)();
    });
    let V = (e) => {
        let { destination: l } = e,
            [, n] = l,
            a = A[n];
        if (void 0 === a) return void c.A.increment({ name: i.K.IN_APP_REPORT_NAVIGATE_TO_NONEXISTENT_NODE });
        if (a.elements.some((e) => "skip" === e.type) && a.button?.type === "next")
            return V({ ...e, destination: ["", a.button.target] });
        if (
            (O([...D, e]),
            null != a.key && _?.(a.key),
            k(void 0),
            R(void 0),
            t.name === h.t0.MESSAGE || t.name === h.t0.FIRST_DM)
        ) {
            let e = t.record.id;
            u.Ay.trackWithMetadata(ea.HAw.IAR_NAVIGATE, {
                message_id: e,
                content_type: t.name,
                report_sub_type: a.report_type,
                current_node: A[y].id,
                next_node: a.id,
            });
        }
        E(n);
    };
    async function H(e) {
        let n = b ? await (0, x.zC)(l, t, [...D, e]) : await (0, x.bo)(l, t, [...D, e], v),
            a = n?.body?.report_id;
        (null != a && L(a), U(A[e.nodeRef].report_type), p?.(a));
    }
    function W() {
        if (D.length < 1) return;
        let e = [...D],
            l = e.pop(),
            n = l?.nodeRef ?? f;
        if (t.name === h.t0.MESSAGE || t.name === h.t0.FIRST_DM) {
            let e = t.record.id;
            u.Ay.trackWithMetadata(ea.HAw.IAR_NAVIGATE, {
                message_id: e,
                content_type: t.name,
                report_sub_type: A[n].report_type,
                current_node: A[y].id,
                next_node: A[n].id,
            });
        }
        (k(l?.multiSelect?.state), R(l?.textInput), E(n), O(e), _?.(".."));
    }
    let F = a.useCallback(
        (e, t) => {
            let l;
            for (let t in A) {
                let n = A[t];
                if (n.key === e) {
                    l = n;
                    break;
                }
            }
            if (null == l) return;
            let n = D.findIndex((e) => e.nodeRef === l.id);
            if (n >= 0) {
                let e = D.slice(0, n),
                    t = D[n];
                (R(t?.textInput), k(t?.multiSelect?.state), O(e));
            } else (O([]), R(void 0), k(void 0));
            (B(t), E(l.id));
        },
        [A, D],
    );
    a.useEffect(() => {
        null != P && B(void 0);
    }, [P]);
    let z = a.useMemo(() => {
        let e = [],
            t = [];
        for (let l in A) {
            let n = A[l];
            if (n.id !== N && n.id !== S && n.id !== f) {
                if (n.key.endsWith("_SUBMIT") || n.button?.type === "submit") {
                    t.push(n);
                    continue;
                }
                if ((e.push(n), n.button?.type === "next")) {
                    let t = n.button?.target,
                        l = e.indexOf(A[t]);
                    -1 !== l && (e.splice(l, 1), e.push(A[t]));
                }
            }
        }
        return [A[f], ...e, ...t, A[N], A[S]];
    }, [A, f, S, N]);
    return (0, n.jsx)(s.EO, {
        "data-migration-pending": !0,
        transitionState: g.transitionState,
        "aria-labelledby": j,
        parentComponent: "InAppReportModal",
        children: (0, n.jsx)(r.t, {
            width: 440,
            activeSlide: y,
            centered: !1,
            onSlideReady: I,
            children: z.map((e) =>
                (0, n.jsx)(
                    r.q,
                    {
                        id: e.id,
                        children: (0, n.jsx)("div", {
                            className: lr.B,
                            children: (0, n.jsx)(ls, {
                                node: e,
                                reportType: t,
                                reportSubType: G,
                                history: D,
                                onModalClose: g.onClose,
                                onSelectChild: V,
                                onNavigateBack: W,
                                onNavigateToNode: F,
                                multiSelect: C,
                                textInput: M,
                                successNodeId: N,
                                failNodeId: S,
                                onSubmit: H,
                                reportId: w,
                                nodeMap: A,
                                initialErrorMessage: e.id === y ? P : void 0,
                                headerId: e.id === y ? j : void 0,
                                isSlideReady: T === e.id && e.id === y,
                            }),
                        }),
                    },
                    e.id,
                ),
            ),
        }),
    });
};
