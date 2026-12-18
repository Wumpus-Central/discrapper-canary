(l.d(t, { default: () => lf }), l(321073));
var n = l(477900),
    i = l(582128),
    a = l(731738),
    s = l(935462),
    r = l(430690),
    d = l(964486),
    o = l(149468),
    u = l(915089),
    c = l(913379),
    m = l(923531),
    x = l(17372),
    h = l(369053),
    g = l(124321),
    p = l(2110),
    v = l(826059),
    _ = l(765178),
    b = l(534514),
    j = l(815021),
    A = l(834730),
    f = l(70688),
    N = l(683071),
    y = l(235986),
    S = l(46054),
    E = l(834981),
    T = l(840387),
    I = l(403362),
    C = l(478437),
    k = l(873298),
    M = l(253932),
    D = l(146587);
let R = {
    getTitle: () => D.intl.string(D.t.vJOqMB),
    getDisabledTitle: () => D.intl.string(D.t["B5ZvY+"]),
    getDescription: () => D.intl.string(D.t["43UEUh"]),
    eligibleReportSubtypes: [x.TS.SUB_SPAM],
    eligibleChannelTypes: [C.r.DM, C.r.GROUP_DM],
    onApply: () => M.he.updateSetting(k.he.NON_FRIENDS),
    predicate: () => M.he.getSetting() === k.he.DISABLED,
};
var O = l(444802);
let w = {
    getTitle: () => D.intl.string(D.t.RVX1zT),
    getDisabledTitle: () => D.intl.string(D.t.SYkEBi),
    getDescription: () => D.intl.string(D.t.aqlmp8),
    eligibleReportSubtypes: [x.TS.SUB_GORE, x.TS.SUB_GLORIFYING_VIOLENCE],
    onApply: () =>
        (0, O.qY)(
            (function () {
                let { goreContentGuilds: e, goreContentFriendDm: t, goreContentNonFriendDm: l } = (0, O.T4)(),
                    n = {};
                return (
                    e === k.TO.SHOW && (n.goreContentGuilds = k.TO.BLUR),
                    t === k.TO.SHOW && (n.goreContentFriendDm = k.TO.BLUR),
                    l === k.TO.SHOW && (n.goreContentNonFriendDm = k.TO.BLUR),
                    n
                );
            })(),
        ),
    predicate: () => {
        let { goreContentGuilds: e, goreContentFriendDm: t, goreContentNonFriendDm: l } = (0, O.T4)();
        return e === k.TO.SHOW || t === k.TO.SHOW || l === k.TO.SHOW;
    },
};
var L = l(632119);
let G = {
        getTitle: () => D.intl.string(D.t["Gtck/t"]),
        getDisabledTitle: () => D.intl.string(D.t.E6UmXa),
        getDescription: () => D.intl.string(D.t.jcRSp6),
        eligibleReportSubtypes: [
            x.TS.SUB_CSAM,
            x.TS.SUB_LOLI,
            x.TS.SUB_NCP,
            x.TS.SUB_SEXUALLY_DEGRADING_CONTENT,
            x.TS.SUB_UNSOLICITED_PORN,
        ],
        onApply: () =>
            (0, L.Jz)(
                (function () {
                    let {
                            explicitContentGuilds: e,
                            explicitContentFriendDm: t,
                            explicitContentNonFriendDm: l,
                        } = (0, L.C$)(),
                        n = {};
                    return (
                        e === k.TO.SHOW && (n.explicitContentGuilds = k.TO.BLUR),
                        t === k.TO.SHOW && (n.explicitContentFriendDm = k.TO.BLUR),
                        l === k.TO.SHOW && (n.explicitContentNonFriendDm = k.TO.BLUR),
                        n
                    );
                })(),
            ),
        predicate: () => {
            let { explicitContentGuilds: e, explicitContentFriendDm: t, explicitContentNonFriendDm: l } = (0, L.C$)();
            return e === k.TO.SHOW || t === k.TO.SHOW || l === k.TO.SHOW;
        },
    },
    U = {
        [x.Wb.SAFETY_DM_SPAM_FILTER]: R,
        [x.Wb.SAFETY_SC_FILTERS_SEXUAL_MEDIA]: G,
        [x.Wb.SAFETY_SC_FILTERS_GRAPHIC_MEDIA]: w,
    };
var P = l(825484),
    B = l(43990),
    V = l(682615);
let H = (e) => {
    let t,
        {
            button: l,
            submitting: i,
            disableNext: a,
            onClick: r,
            canNavigateBack: d,
            onBackClicked: o,
            isModeratorReport: u,
            className: c,
        } = e,
        m = null != l && "cancel" !== l.type,
        x = d && l?.type !== "done";
    if (!(m || x)) return null;
    let h = D.intl.string(D.t.i4jeWR);
    return (
        l?.type === "submit"
            ? ((t = "critical-primary"), (h = u ? D.intl.string(V.default.ZUyreS) : D.intl.string(D.t["G+vU89"])))
            : l?.type === "next"
              ? (h = D.intl.string(D.t.PDTjLN))
              : l?.type === "cancel" && ((h = D.intl.string(D.t["ETE/oC"])), (t = "secondary")),
        (0, n.jsx)(s.jl, {
            "data-migration-pending": !0,
            direction: y.A.Direction.HORIZONTAL,
            className: c,
            children: (0, n.jsxs)(P.e, {
                fullWidth: !0,
                children: [
                    x &&
                        (0, n.jsx)(B.$, {
                            onClick: o,
                            variant: "secondary",
                            disabled: i,
                            text: D.intl.string(D.t["13/7kX"]),
                        }),
                    m &&
                        (0, n.jsx)(B.$, {
                            onClick: function () {
                                null != l && r(l);
                            },
                            variant: t,
                            disabled: i || a,
                            text: h,
                        }),
                ],
            }),
        })
    );
};
var W = l(855986),
    F = l(692617),
    z = l(573435),
    K = l(973172),
    Q = l(712440),
    $ = l(733110),
    q = l(186272),
    Y = l(661191),
    Z = l(948492),
    J = l(532406);
let X = (e) => {
    let { entry: t } = e,
        { name: l } = t,
        a = (0, W.bG)([$.A], () => $.A.getNewestTokenForApplication(t.id)),
        s = t.getIconURL(40) ?? J,
        r = (0, K.A)({ application: t }),
        d = i.useRef(!1);
    i.useEffect(() => {
        d.current || (Q.A.fetch(), (d.current = !0));
    }, []);
    let o = null != a ? Y.default.extractTimestamp(a.id) : void 0;
    return (0, n.jsxs)("div", {
        className: Z.kL,
        children: [
            (0, n.jsx)(b.D, { className: Z.wx, variant: "heading-xs/medium", children: D.intl.string(D.t["aYfK/w"]) }),
            (0, n.jsx)("div", {
                className: Z.vU,
                children: (0, n.jsxs)("div", {
                    className: Z.qi,
                    children: [
                        (0, n.jsx)(z.Ay, {
                            mask: z.Ay.Masks.AVATAR_DEFAULT,
                            width: 40,
                            height: 40,
                            className: Z.VE,
                            children: (0, n.jsx)("img", { src: s, alt: "", className: Z.Z2 }),
                        }),
                        (0, n.jsxs)("div", {
                            className: Z.FS,
                            children: [
                                (0, n.jsx)(A.E, { color: "text-strong", variant: "body-md/medium", children: l }),
                                r.length > 0
                                    ? (0, n.jsxs)(n.Fragment, {
                                          children: [
                                              (0, n.jsx)(A.E, {
                                                  color: "text-default",
                                                  variant: "body-md/normal",
                                                  children: (0, q.A)(r.length),
                                              }),
                                              (0, n.jsx)(F.A, { className: Z.uM, guilds: r, maxGuilds: 6 }),
                                          ],
                                      })
                                    : (0, n.jsxs)(n.Fragment, {
                                          children: [
                                              (0, n.jsx)(A.E, {
                                                  color: "text-default",
                                                  variant: "body-md/normal",
                                                  children: t.bot?.tag,
                                              }),
                                              null != o &&
                                                  (0, n.jsx)(A.E, {
                                                      color: "text-default",
                                                      variant: "body-md/normal",
                                                      children: D.intl.formatToPlainString(D.t.C9rUO8, {
                                                          authorizedAt: o,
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
var ee = l(492366),
    et = l(440121),
    el = l(632738),
    en = l(734057),
    ei = l(994500),
    ea = l(562153),
    es = l(652215);
let er = (e) => {
    let { user: t, channelId: l, reportId: a, reportType: s } = e,
        r = (0, W.bG)([ei.A], () => ei.A.isBlocked(t.id), [t.id]),
        d = (0, W.bG)([en.A], () => en.A.getChannel(l), [l]),
        u = i.useMemo(() => ea.Ay.getName(d?.guild_id, d?.id, t), [d, t]),
        c = i.useCallback(() => {
            (o.Ay.trackWithMetadata(es.HAw.IAR_BLOCK_USER_BUTTON_CLICKED, { other_user_id: t.id, report_id: a }),
                ee.A.blockUser(t.id, { location: "ReportMenuBlockUser-iOS" }, l).then(() => {
                    et.A.showBlockSuccessToast(t.id, l);
                }));
        }, [t, a, l]);
    return (0, n.jsx)(el.PQ, {
        title: D.intl.formatToPlainString(D.t["Q1o/f3"], { username: u }),
        description: D.intl.string(D.t.G08MKu),
        buttonText: r ? D.intl.string(D.t.ot2tSp) : D.intl.string(D.t["l+7PZY"]),
        buttonDisabled: r,
        onButtonPress: c,
        buttonVariant: "application" === s.name && r ? "secondary" : "critical-primary",
    });
};
var ed = l(435558),
    eo = l(4498);
let eu = (e) => {
    let t = (0, ed.flatMap)(e.history, (e) => {
        let {
                destination: [t],
                multiSelect: l,
            } = e,
            n = [null, null],
            i = Object.values(l?.state ?? {});
        return (i.length > 0 && (n[0] = i.join(", ")), "" !== t && (n[1] = t), n);
    }).filter((e) => null != e);
    return 0 === t.length
        ? null
        : (0, n.jsxs)("div", {
              className: eo.kL,
              children: [
                  (0, n.jsx)(b.D, {
                      className: eo.MR,
                      color: "text-default",
                      variant: "heading-xs/semibold",
                      children: e.isModeratorReport ? D.intl.string(V.default["6mx/DP"]) : D.intl.string(D.t["+3V9Tp"]),
                  }),
                  t.map((e, t) =>
                      (0, n.jsxs)(
                          "div",
                          {
                              className: eo.P,
                              children: [
                                  (0, n.jsx)("div", { className: eo.RL }),
                                  (0, n.jsx)(A.E, { variant: "body-md/normal", className: eo.b, children: e }),
                              ],
                          },
                          `${e}+${t}`,
                      ),
                  ),
              ],
          });
};
var ec = l(503698),
    em = l.n(ec),
    ex = l(939249),
    eh = l(865116),
    eg = l(147925),
    ep = l(152673),
    ev = l(169535);
let e_ = (e) => {
        let { child: t, onClick: l, nodeMap: i } = e,
            [a, s] = t,
            r = (0, W.bG)([eh.Ay], () => eh.Ay.get("iar_show_report_sub_type_labels")),
            d = i[s],
            o = d?.report_type;
        return (0, n.jsxs)(ex.D, {
            className: em()(ev.Zm, ep.lD),
            onClick: () => l(t),
            children: [
                (0, n.jsxs)("div", {
                    className: ev.OH,
                    children: [
                        (0, n.jsx)(A.E, { className: ev.ix, variant: "body-md/normal", children: a }),
                        r &&
                            null != o &&
                            (0, n.jsx)(A.E, {
                                className: ev.Z$,
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: o,
                            }),
                    ],
                }),
                (0, n.jsx)(eg.A, { className: ev._2, direction: eg.A.Directions.RIGHT }),
            ],
        });
    },
    eb = (e) => {
        let {
            node: { children: t },
            onSelectChild: l,
            nodeMap: i,
        } = e;
        if (null == t || 0 === t.length) return null;
        let a = t.map((e) => {
            let [t, a] = e;
            return (0, n.jsx)(e_, { child: e, onClick: l, nodeMap: i }, `${t}+${a}`);
        });
        return (0, n.jsx)("div", { className: ep.E8, children: a });
    };
(l(323874), l(14289), l(35956));
var ej = l(331322),
    eA = l(95477),
    ef = l(478676),
    eN = l.n(ef),
    ey = l(28863);
let eS = {
    ...eN().defaultRules.link,
    react: function (e, t, l) {
        return (0, n.jsx)(ey.Anchor, { href: e.target, target: "_blank", children: t(e.content, l) }, l.key);
    },
};
var eE = l(210153),
    eT = l(221851);
let eI = ["cdn.discordapp.com", "media.discordapp.net"],
    eC = /^(?:localhost|127\.0\.0\.1|\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})$/,
    ek = (0, I.m6)()
        ? /^https?:\/\/(?:(?:ptb\.|canary\.)?discord(?:app)?\.com|localhost(?::\d+)?|\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}(?::\d+)?)\/channels\/(?:@me|\d+)\/\d+\/\d+$/
        : /^https:\/\/(?:ptb\.|canary\.)?discord(?:app)?\.com\/channels\/(?:@me|\d+)\/\d+\/\d+$/;
function eM(e) {
    try {
        return (new URL(e), !0);
    } catch {
        return !1;
    }
}
function eD(e) {
    return (
        "" !== e &&
        !!eM(e) &&
        !(function (e) {
            try {
                let t = new URL(e);
                if (eI.some((e) => t.hostname === e) || ((0, I.m6)() && eC.test(t.hostname))) return !0;
                return !1;
            } catch {
                return !1;
            }
        })(e)
    );
}
let eR = (e) => {
        let {
                data: { title: t, subtitle: l, placeholder: a, message_link_title: s, message_link_placeholder: r },
                onChange: d,
                initialContentUrl: o,
                initialMessageUrl: u,
                isRequired: c,
            } = e,
            m = i.useMemo(() => S.A.reactParserFor({ ...S.A.defaultRules, link: eS }), []),
            [x, h] = i.useState(""),
            [g, p] = i.useState(""),
            [v, _] = i.useState(null),
            [b, j] = i.useState(null),
            [f, N] = i.useState(!1);
        i.useEffect(() => {
            (h(o?.value ?? ""), p(u?.value ?? ""), o?.value != null && "" !== o.value && N(eD(o.value)));
        }, [o, u]);
        let y = i.useCallback(
                (e) => {
                    if ((h(e), "" === e)) {
                        (_(null), N(!1), p(""), j(null), d({ value: e, isValid: !1 }));
                        return;
                    }
                    if (!eM(e)) {
                        (_(D.intl.string(D.t["24xrGb"])), N(!1), p(""), j(null), d({ value: e, isValid: !1 }));
                        return;
                    }
                    let t = eD(e);
                    (N(t),
                        _(null),
                        t
                            ? "" === g
                                ? d({ value: e, isValid: !1 })
                                : ek.test(g)
                                  ? d({ value: e, isValid: !0 }, { value: g, isValid: !0 })
                                  : d({ value: e, isValid: !1 }, { value: g, isValid: !1 })
                            : (p(""), j(null), d({ value: e, isValid: !0 })));
                },
                [d, g],
            ),
            E = i.useCallback(
                (e) => {
                    if ((p(e), "" === e || !ek.test(e))) {
                        (j(D.intl.string(D.t["24xrGb"])), d({ value: x, isValid: !1 }, { value: e, isValid: !1 }));
                        return;
                    }
                    (j(null), d({ value: x, isValid: !0 }, { value: e, isValid: !0 }));
                },
                [d, x],
            );
        return (0, n.jsxs)("div", {
            children: [
                (0, n.jsxs)(ej.B, {
                    gap: 16,
                    children: [
                        (0, n.jsxs)("div", {
                            className: eT.QB,
                            children: [
                                null != t &&
                                    (0, n.jsx)("div", {
                                        className: eT.QB,
                                        children: (0, n.jsxs)(A.E, {
                                            variant: "body-md/medium",
                                            color: "text-strong",
                                            children: [t, c && (0, n.jsx)("span", { className: eE.m, children: "*" })],
                                        }),
                                    }),
                                (0, n.jsx)(eA.k, { onChange: y, value: x, error: v, placeholder: a, autoFocus: !0 }),
                            ],
                        }),
                        f &&
                            null != s &&
                            (0, n.jsxs)("div", {
                                className: eT.QB,
                                children: [
                                    (0, n.jsx)("div", {
                                        className: eT.QB,
                                        children: (0, n.jsxs)(A.E, {
                                            variant: "body-md/medium",
                                            color: "text-strong",
                                            children: [s, c && (0, n.jsx)("span", { className: eE.m, children: "*" })],
                                        }),
                                    }),
                                    (0, n.jsx)(eA.k, { onChange: E, value: g, error: b, placeholder: r }),
                                ],
                            }),
                    ],
                }),
                null != l && (0, n.jsx)(A.E, { variant: "body-xs/normal", children: m(l) }),
            ],
        });
    },
    eO = (e) => {
        let { element: t, onChange: l, state: a } = e,
            s = t.name,
            r = `${t.name}_message_link`,
            d = i.useCallback(
                (e, t) => {
                    null != t ? l(s, e.value, e.isValid && t.isValid, r, t.value) : l(s, e.value, e.isValid, r, void 0);
                },
                [l, s, r],
            );
        return (0, n.jsx)(eR, {
            data: t.data,
            onChange: d,
            initialContentUrl: a?.[s],
            initialMessageUrl: a?.[r],
            isRequired: t.should_submit_data,
        });
    };
var ew = l(890497),
    eL = l(956956);
let eG = (e) => {
    let { element: t, onChange: l, state: a } = e,
        s = t.name,
        { title: r, options: d } = t.data,
        o = a?.[s]?.value ?? void 0,
        [u, c] = i.useState(o);
    i.useEffect(() => {
        c(o);
    }, [o]);
    let m = i.useMemo(
            () =>
                d
                    .map((e) => {
                        let t = e.label;
                        try {
                            t = (0, eL.Gw)(e.value);
                        } catch {}
                        return { id: e.id ?? e.value, value: e.value, label: t };
                    })
                    .sort((e, t) => e.label.localeCompare(t.label)),
            [d],
        ),
        x = i.useCallback(
            (e) => {
                null != e && (c(e), l(s, e));
            },
            [l, s],
        );
    return (0, n.jsx)("div", {
        className: eT.QB,
        children: (0, n.jsx)(ew.Z, {
            label: r,
            value: u,
            required: t.should_submit_data,
            onSelectionChange: x,
            options: m,
            selectionMode: "single",
            maxOptionsVisible: 4,
            fullWidth: !0,
        }),
    });
};
var eU = l(933958),
    eP = l(988534);
let eB = (e) => {
    let { application: t, reportId: l } = e,
        [a, s] = i.useState(!1),
        r = (0, W.bG)([$.A], () => $.A.getNewestTokenForApplication(t.id));
    i.useEffect(() => {
        null != r && s(!0);
    }, [r]);
    let d = i.useRef(!1);
    i.useEffect(() => {
        d.current || (Q.A.fetch(), (d.current = !0));
    }, []);
    let u = (0, W.bG)([eU.Ay], () => eU.Ay.getSelfEmbeddedActivities()),
        c = i.useCallback(() => {
            if (
                (s(!1),
                o.Ay.trackWithMetadata(es.HAw.IAR_DEAUTHORIZE_APP_BUTTON_CLICKED, {
                    application_id: t.id,
                    report_id: l,
                }),
                null == r)
            )
                return;
            Q.A.delete(r.id);
            let e = u.get(t.id);
            null != e && (0, eP.d)({ location: e.location, applicationId: t.id, showFeedback: !1 });
        }, [t.id, r, u, l]);
    return null == t
        ? null
        : (0, n.jsx)(el.PQ, {
              title: D.intl.string(D.t.ygG62M),
              description: D.intl.string(D.t.S51EKg),
              buttonText: a ? D.intl.string(D.t.xXpoGV) : D.intl.string(D.t.JsiUnL),
              buttonDisabled: !a,
              onButtonPress: c,
              buttonVariant: a ? "critical-primary" : "secondary",
          });
};
var eV = l(966608),
    eH = l(596344),
    eW = l(576705);
let eF = (e) => {
    let { message: t, reportId: l } = e,
        [a, s] = i.useState(!1),
        r = (0, W.bG)([eH.A], () => null != eH.A.getMessage(t.getChannelId(), t.id), [t]),
        [d] = i.useState(r),
        u = a || (d && !r),
        c = i.useCallback(() => {
            (s(!0),
                o.Ay.trackWithMetadata(es.HAw.IAR_DELETE_MESSAGE_BUTTON_CLICKED, { report_id: l }),
                eV.A.deleteMessage(t.getChannelId(), t.id));
        }, [t, l]),
        m = i.useMemo(() => {
            let e = en.A.getChannel(t.getChannelId());
            return (
                null != e &&
                e.type !== es.rbe.DM &&
                e.type !== es.rbe.GROUP_DM &&
                eW.A.canWithPartialContext(es.xBc.MANAGE_MESSAGES, { channelId: e.id })
            );
        }, [t]);
    return null != t && m
        ? (0, n.jsx)(el.PQ, {
              title: D.intl.string(D.t.c9BHL9),
              description: D.intl.string(D.t.dK8S0w),
              buttonText: u ? D.intl.string(D.t.f3pnLL) : D.intl.string(D.t.ch2xbt),
              buttonDisabled: u,
              buttonVariant: "critical-primary",
              onButtonPress: c,
          })
        : null;
};
var ez = l(691885);
let eK = (e) => {
        let { element: t, onChange: l, initialOption: a } = e,
            [s, r] = i.useState("");
        i.useEffect(() => {
            r(a ?? "");
        }, [a]);
        let d = t.name,
            { title: o, options: u } = t.data,
            c = i.useMemo(() => u.map((e) => ({ ...e, id: e.id ?? e.value })), [u]),
            m = i.useCallback(
                (e) => {
                    null != e && (r(e), l(e));
                },
                [l],
            );
        return (0, n.jsx)(
            "div",
            {
                className: eT.QB,
                children: (0, n.jsx)(ez.l, {
                    label: o,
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
    eQ = (e) => {
        let { elements: t, onChange: l, state: i } = e,
            a = t.map((e) => {
                let t = e.name;
                return (0, n.jsx)(
                    eK,
                    { element: e, initialOption: i?.[t]?.value ?? void 0, onChange: (e) => l(t, e) },
                    t,
                );
            });
        return (0, n.jsx)("div", { children: a });
    };
var e$ = l(509434),
    eq = l(975807),
    eY = l(601576);
let eZ = (e) => {
    let {
        data: { url: t, link_text: l, link_description: i, is_localized: a },
    } = e;
    return a
        ? (0, n.jsxs)(ex.D, {
              role: "link",
              className: em()(eY.$J, ep.lD),
              onClick: function () {
                  (0, eq.A)(t);
              },
              children: [
                  (0, n.jsxs)("div", {
                      className: eY.xU,
                      children: [
                          (0, n.jsx)(A.E, { className: eY.__invalid_linkText, variant: "body-md/normal", children: l }),
                          null != i &&
                              "" !== i &&
                              (0, n.jsx)(A.E, { variant: "body-md/normal", color: "text-muted", children: i }),
                      ],
                  }),
                  (0, n.jsx)(e$.LinkExternalSmallIcon, { size: "sm", color: "currentColor", className: eY.wP }),
              ],
          })
        : null;
};
function eJ(e) {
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
            return (0, n.jsx)(eZ, { data: l }, `external-link+${t}`);
        }),
        i = t.some((e) => {
            let { data: t } = e;
            return t.is_header_hidden;
        });
    return (0, n.jsxs)("div", {
        className: em()(eY.nV, ep.E8),
        children: [
            !i &&
                (0, n.jsx)(b.D, {
                    variant: "heading-xs/medium",
                    color: "text-default",
                    className: eY.wx,
                    children: D.intl.string(D.t.hvVgAZ),
                }),
            l,
        ],
    });
}
var eX = l(103557);
let e0 = (e) => {
        let {
                data: {
                    title: t,
                    subtitle: l,
                    description: a,
                    placeholder: s,
                    rows: r,
                    character_limit: d,
                    pattern: o,
                },
                onChange: u,
                initialText: c,
                isRequired: m,
            } = e,
            x = i.useMemo(() => S.A.reactParserFor({ ...S.A.defaultRules, link: eS }), []),
            [h, g] = i.useState(""),
            [p, v] = i.useState(null);
        i.useEffect(() => {
            g(c?.value ?? "");
        }, [c]);
        let _ = i.useCallback(
            (e) => {
                let t = null == o || new RegExp(o).test(e);
                (g(e), v(t || "" === e ? null : D.intl.string(D.t["24xrGb"])), u({ value: e, isValid: t }));
            },
            [u, o],
        );
        return (0, n.jsxs)("div", {
            children: [
                (0, n.jsxs)("div", {
                    className: eT.QB,
                    children: [
                        null != t &&
                            (0, n.jsxs)(A.E, {
                                variant: "body-md/medium",
                                color: "text-strong",
                                children: [t, m && (0, n.jsx)("span", { className: eE.m, children: "*" })],
                            }),
                        null != a &&
                            (0, n.jsx)("div", {
                                className: eT.a5,
                                children: (0, n.jsx)(A.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: a,
                                }),
                            }),
                    ],
                }),
                1 === r
                    ? (0, n.jsx)(eA.k, { maxLength: d, onChange: _, value: h, error: p, placeholder: s })
                    : (0, n.jsx)(eX.f, { maxLength: d, onChange: _, value: h, error: p, rows: r, placeholder: s }),
                null != l &&
                    (0, n.jsx)("div", {
                        className: eT.a5,
                        children: (0, n.jsx)(A.E, { variant: "body-xs/normal", color: "text-muted", children: x(l) }),
                    }),
            ],
        });
    },
    e1 = (e) => {
        let { elements: t, onChange: l, state: i } = e,
            a = t.map((e) => {
                let t = e.name;
                return (0, n.jsx)(
                    e0,
                    {
                        data: e.data,
                        onChange: (e) => l(t, e.value, e.isValid),
                        initialText: i?.[t] ?? void 0,
                        isRequired: e.should_submit_data,
                    },
                    t,
                );
            });
        return (0, n.jsx)("div", { className: eE.k, children: a });
    };
var e3 = l(682163),
    e4 = l(71393),
    e8 = l(458068);
let e2 = (e) => {
    let { entry: t } = e,
        l = en.A.getChannel(t.channelId);
    if (null == l) return null;
    let i = e4.A.getGuild(l.guild_id);
    return null == i
        ? null
        : (0, n.jsxs)("div", {
              className: e8.kL,
              children: [
                  (0, n.jsx)(b.D, {
                      className: e8.wx,
                      variant: "heading-xs/medium",
                      children: D.intl.string(D.t.nTe4HC),
                  }),
                  (0, n.jsxs)("div", {
                      className: e8.bo,
                      children: [
                          (0, n.jsxs)("div", {
                              className: e8.mo,
                              children: [
                                  (0, n.jsx)(e3.Ay, { guild: i, size: e3.Ay.Sizes.MINI, className: e8.xG }),
                                  (0, n.jsx)(A.E, {
                                      color: "text-default",
                                      variant: "body-sm/normal",
                                      children: i.name,
                                  }),
                              ],
                          }),
                          (0, n.jsx)(A.E, { variant: "body-md/semibold", color: "text-strong", children: t.name }),
                      ],
                  }),
              ],
          });
};
var e6 = l(486020),
    e9 = l(695451);
let e5 = (e) => {
    let { entry: t } = e,
        { id: l, icon: i, name: a } = t,
        s = e6.Ay.getGuildIconURL({ id: l, icon: i, size: 32 }) ?? void 0;
    return (0, n.jsxs)("div", {
        className: e9.kL,
        children: [
            (0, n.jsx)(b.D, { className: e9.wx, variant: "heading-xs/medium", children: D.intl.string(D.t.nTe4HC) }),
            (0, n.jsx)("div", {
                className: e9.bo,
                children: (0, n.jsxs)("div", {
                    className: e9.OA,
                    children: [
                        (0, n.jsx)(z.Ay, {
                            mask: z.Ay.Masks.SQUIRCLE,
                            width: 32,
                            height: 32,
                            className: e9.$d,
                            children: (0, n.jsx)("img", { src: s, alt: "", className: e9.$f }),
                        }),
                        (0, n.jsx)(A.E, { color: "text-default", variant: "body-sm/normal", children: a }),
                    ],
                }),
            }),
        ],
    });
};
var e7 = l(120337);
let te = (e) => {
    let { guild: t } = e;
    return (0, n.jsxs)("div", {
        className: e7.kL,
        children: [
            (0, n.jsx)(b.D, { className: e7.wx, variant: "heading-xs/medium", children: D.intl.string(D.t["0ox7Hq"]) }),
            (0, n.jsx)("div", {
                className: e7.bo,
                children: (0, n.jsxs)("div", {
                    className: e7.OA,
                    children: [
                        (0, n.jsx)("div", {
                            className: e7.$f,
                            children: (0, n.jsx)(e3.Ay, { guild: t, size: e3.Ay.Sizes.LARGE }),
                        }),
                        (0, n.jsx)("div", {
                            children: (0, n.jsx)(A.E, {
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
var tt = l(285496);
let tl = (e) => {
    let { event: t } = e,
        l = (0, W.bG)([e4.A], () => e4.A.getGuild(t.guild_id));
    return null == l
        ? null
        : (0, n.jsxs)("div", {
              className: tt.kL,
              children: [
                  (0, n.jsx)(b.D, {
                      className: tt.wx,
                      variant: "heading-xs/medium",
                      children: D.intl.string(D.t.SDTOL7),
                  }),
                  (0, n.jsxs)("div", {
                      className: tt.bo,
                      children: [
                          (0, n.jsxs)("div", {
                              className: tt.OA,
                              children: [
                                  (0, n.jsx)(e3.Ay, { guild: l, size: e3.Ay.Sizes.MINI, className: tt.$f }),
                                  (0, n.jsx)(A.E, {
                                      color: "text-default",
                                      variant: "body-sm/normal",
                                      children: l.name,
                                  }),
                              ],
                          }),
                          (0, n.jsx)(A.E, { variant: "body-md/semibold", color: "text-strong", children: t.name }),
                      ],
                  }),
              ],
          });
};
var tn = l(101405);
let ti = (e) => {
        let {
                node: { header: t, subheader: l, button: a },
                isModeratorReport: s,
                isTidaReport: r = !1,
                hideTitle: d = !1,
                hideSubmitInfo: o = !1,
            } = e,
            u = a?.type === "submit",
            c = i.useMemo(() => S.A.reactParserFor({ ...S.A.defaultRules, link: eS }), []);
        return (0, n.jsxs)("div", {
            className: tn.N,
            children: [
                d || null == t || "" === t
                    ? null
                    : (0, n.jsx)(b.D, { variant: "heading-lg/semibold", color: "text-strong", children: t }),
                null != l && "" !== t
                    ? (0, n.jsx)(A.E, {
                          variant: "body-md/normal",
                          color: "text-subtle",
                          className: tn.m,
                          children: c(l),
                      })
                    : null,
                u &&
                    !s &&
                    !r &&
                    !o &&
                    (0, n.jsx)(A.E, { variant: "body-sm/normal", children: D.intl.format(D.t.Q0tSKT, {}) }),
            ],
        });
    },
    ta = (e) => {
        let { user: t, channelId: l, reportId: a } = e,
            { isIgnored: s, isBlocked: r } = (0, W.cf)(
                [ei.A],
                () => ({ isIgnored: ei.A.isIgnored(t.id), isBlocked: ei.A.isBlocked(t.id) }),
                [t],
            ),
            d = (0, W.bG)([en.A], () => en.A.getChannel(l), [l]),
            u = i.useMemo(() => ea.Ay.getName(d?.guild_id, d?.id, t), [d, t]),
            c = i.useCallback(() => {
                (o.Ay.trackWithMetadata(es.HAw.IAR_IGNORE_USER_BUTTON_CLICKED, { other_user_id: t.id, report_id: a }),
                    ee.A.ignoreUser(t.id, "web_iar_ignore_user_element", l));
            }, [t, a, l]),
            m = i.useMemo(() => s || r, [s, r]);
        return (0, n.jsx)(el.PQ, {
            title: D.intl.formatToPlainString(D.t.U3yyFs, { username: u }),
            description: D.intl.string(D.t.naWE6W),
            buttonText: m ? D.intl.string(D.t.nDdxOG) : D.intl.string(D.t.ICYEfY),
            buttonDisabled: m,
            onButtonPress: c,
        });
    };
var ts = l(672874);
let tr = (e) => {
    let {
            node: { info: t },
        } = e,
        l = i.useMemo(() => S.A.reactParserFor({ ...S.A.defaultRules, link: eS }), []),
        a = null != t ? l(t) : null;
    return null == a
        ? null
        : (0, n.jsx)("div", { className: ts.e, children: (0, n.jsx)(N.w, { type: "info", message: a, role: "none" }) });
};
var td = l(952270),
    to = l(29796),
    tu = l(983851),
    tc = l(264789);
let tm = { eye_slash: td.EyeSlashIcon, microphone_warning: to.MicrophoneWarningIcon, voice: tu.VoiceNormalIcon };
function tx(e) {
    let { element: t } = e,
        { header: l, rows: a, footer: s, is_localized: r } = t.data,
        d = i.useMemo(() => S.A.reactParserFor({ ...S.A.defaultRules, link: eS }), []);
    return r
        ? (0, n.jsxs)("div", {
              className: tc.kL,
              children: [
                  (0, n.jsx)(b.D, { variant: "heading-xs/medium", color: "text-default", children: l }),
                  (0, n.jsx)("ul", {
                      className: tc.Ge,
                      children: a.map((e) => {
                          let { icon: t, title: l, description: i } = e,
                              a = tm[t];
                          return (0, n.jsxs)(
                              "li",
                              {
                                  className: tc.nM,
                                  children: [
                                      null != a &&
                                          (0, n.jsx)(a, { size: "sm", color: "currentColor", className: tc.Kk }),
                                      (0, n.jsxs)("div", {
                                          className: tc.Qq,
                                          children: [
                                              (0, n.jsx)(A.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-strong",
                                                  children: l,
                                              }),
                                              (0, n.jsx)(A.E, {
                                                  variant: "body-xs/medium",
                                                  color: "text-muted",
                                                  children: i,
                                              }),
                                          ],
                                      }),
                                  ],
                              },
                              t,
                          );
                      }),
                  }),
                  null != s &&
                      (0, n.jsx)(A.E, {
                          variant: "body-xs/normal",
                          color: "text-muted",
                          className: tc.qr,
                          children: d(s),
                      }),
              ],
          })
        : null;
}
let th = S.A.reactParserFor({ ...S.A.defaultRules, link: eS }),
    tg = (e) => {
        let { element: t } = e,
            { body: l, notice_type: i, visible_when: a } = t.data,
            s = th(l);
        return null == s ? null : (0, n.jsx)(N.w, { type: i, message: s, role: null != a ? "status" : "none" });
    };
var tp = l(314116),
    tv = l(727419);
let t_ = (e) => {
    let { guildId: t, reportId: l, buttonIcon: a } = e,
        [s, r] = i.useState(!1),
        d = e4.A.getGuild(t),
        u = null != d;
    i.useEffect(() => {
        r(!u);
    }, [u]);
    let c = i.useCallback(() => {
        (r(!0),
            o.Ay.trackWithMetadata(es.HAw.IAR_LEAVE_GUILD_BUTTON_CLICKED, { guild_id: t, report_id: l }),
            tv.A.leaveGuild(t));
    }, [t, l]);
    return null == d
        ? null
        : (0, n.jsx)(el.PQ, {
              title: D.intl.string(D.t.cU96ip),
              description: D.intl.formatToPlainString(D.t["26mR6/"], { guildName: d?.name }),
              buttonText: s ? D.intl.string(D.t["9Ak99h"]) : D.intl.string(D.t.F3qExp),
              buttonIcon: a,
              buttonDisabled: s,
              buttonVariant: "critical-primary",
              onButtonPress: function () {
                  null != d &&
                      (0, tp.A)({
                          title: D.intl.formatToPlainString(D.t["1GX6P/"], { name: d.name }),
                          subtitle: D.intl.format(D.t.ZEXC0r, { name: d.name }),
                          confirmText: D.intl.string(D.t.J2TBi3),
                          onConfirm: c,
                      });
              },
          });
};
var tb = l(960027),
    tj = l(597798),
    tA = l(47167),
    tf = l(309010);
function tN(e) {
    let { channel: t, reportId: l } = e,
        a = (0, tA.Ay)(t),
        [s, r] = i.useState(!1),
        d = (0, W.bG)([tf.Ay], () => tf.Ay.getVoiceChannelId() === t.id),
        u = s || !d;
    return (0, n.jsx)(el.PQ, {
        title: D.intl.string(D.t["UHz/AS"]),
        description: D.intl.formatToPlainString(D.t["TUtm8/"], { channelName: a }),
        buttonText: D.intl.string(D.t["6vrfgt"]),
        buttonIcon: tb.PhoneHangUpIcon,
        buttonDisabled: u,
        buttonVariant: "critical-primary",
        onButtonPress: function () {
            u ||
                tf.Ay.getVoiceChannelId() !== t.id ||
                (tj.default.disconnect(),
                o.Ay.trackWithMetadata(es.HAw.IAR_LEAVE_VOICE_CALL_BUTTON_CLICKED, {
                    report_id: l,
                    guild_id: t.guild_id,
                    channel_id: t.id,
                }),
                r(!0));
        },
    });
}
var ty = l(95362),
    tS = l(387408),
    tE = l(763754),
    tT = l(491182),
    tI = l(74096),
    tC = l(549587),
    tk = l(448368),
    tM = l(538355);
l(838541);
var tD = l(660845);
let tR = (e) => {
    let { message: t } = e,
        l = (0, tE.Ay)(t),
        a = (0, W.bG)([en.A], () => en.A.getChannel(t.channel_id)),
        s = i.useMemo(() => (0, tS.A)(t), [t]),
        { content: r } = (0, tM.A)(s, { hideSimpleEmbedContent: !1 }),
        d = M.hH.useSetting(),
        o = i.useCallback(() => {
            let { leadingIcon: e, trailingIcon: l } = (0, tk.o)(t, r, !1, !1, "", {
                leadingIconClass: tD.$r,
                trailingIconClass: tD.$r,
                iconSize: 20,
            });
            return (0, n.jsxs)("div", {
                className: tD.hQ,
                children: [e, (0, n.jsx)(tI.Ay, { message: t, content: r, compact: d }), l],
            });
        }, [t, r, d]);
    return null == a
        ? null
        : (0, n.jsxs)("div", {
              className: tD.kL,
              children: [
                  (0, n.jsx)(b.D, {
                      className: tD.wx,
                      variant: "heading-xs/medium",
                      children: D.intl.string(D.t.iouM3a),
                  }),
                  (0, n.jsx)(ty.Ip, {
                      className: tD.PI,
                      children: (0, n.jsx)(tT.A, {
                          childrenMessageContent: o(),
                          childrenHeader: (0, n.jsx)(tC.Ay, {
                              message: t,
                              channel: a,
                              author: l,
                              guildId: a.guild_id,
                              disableGuildTagProfile: !0,
                          }),
                          disableInteraction: !0,
                          author: l,
                      }),
                  }),
              ],
          });
};
var tO = l(150934),
    tw = l(427831);
let tL = (e) => {
        let { onChange: t, label: l, subtitle: i, selected: a } = e;
        return (0, n.jsx)("div", {
            className: tw.yc,
            children: (0, n.jsx)(tO.S, { checked: a, onChange: t, label: l, description: i }),
        });
    },
    tG = (e) => {
        let { element: t, title: l, state: i, onChange: a } = e;
        if (t?.type !== "checkbox") return null;
        let { data: s } = t;
        return (0, n.jsxs)("div", {
            children: [
                null != l &&
                    (0, n.jsxs)(A.E, {
                        variant: "body-md/medium",
                        color: "text-strong",
                        className: tw.DD,
                        children: [l, t.should_submit_data && (0, n.jsx)("span", { className: tw.mw, children: "*" })],
                    }),
                s.map((e, t) => {
                    let [l, s, r] = e;
                    return (0, n.jsx)(
                        tL,
                        { onChange: () => a(l, s), selected: l in i, label: s, subtitle: r },
                        `${t}+button`,
                    );
                }),
            ],
        });
    };
var tU = l(832712),
    tP = l(543465),
    tB = l(477427);
let tV = (e) => {
    let { user: t, channelId: l, reportId: a } = e,
        s = en.A.getDMFromUserId(t.id),
        r = (0, W.bG)([en.A], () => en.A.getChannel(l), [l]),
        d = i.useMemo(() => ea.Ay.getName(r?.guild_id, r?.id, t), [r, t]),
        u = (0, W.bG)([tP.Ay], () => (null == s ? null : tP.Ay.isChannelMuted(null, s))),
        [c, m] = i.useState(u ?? !1),
        x = i.useCallback(() => {
            null != s &&
                (m(!0),
                o.Ay.trackWithMetadata(es.HAw.IAR_MUTE_USER_BUTTON_CLICKED, { other_user_id: t.id, report_id: a }),
                tU.A.updateChannelOverrideSettings({
                    guildId: null,
                    channelId: s,
                    settings: { muted: !0 },
                    label: tB.fd.Muted,
                }),
                et.A.showMuteSuccessToast(t.id, l));
        }, [s, l, t, a]);
    return (0, n.jsx)(el.PQ, {
        title: D.intl.formatToPlainString(D.t.TRp5wR, { username: d }),
        description: D.intl.string(D.t["yM/+AJ"]),
        buttonText: c ? D.intl.string(D.t.E8x4Nj) : D.intl.string(D.t.HITUcR),
        buttonDisabled: c,
        onButtonPress: x,
    });
};
var tH = l(771871),
    tW = l(580652);
let tF = (e) => {
    let { element: t, onChange: l, state: a } = e,
        s = t.name,
        { title: r, options: d } = t.data,
        o = a?.[s]?.value ?? void 0,
        [u, c] = i.useState(o);
    i.useEffect(() => {
        c(o);
    }, [o]);
    let m = i.useMemo(() => d.map((e) => ({ name: e.label, value: e.value })), [d]),
        x = i.useCallback(
            (e) => {
                null != e && (c(e), l(s, e));
            },
            [l, s],
        );
    return (0, n.jsxs)("div", {
        children: [
            (0, n.jsxs)(A.E, {
                variant: "body-md/medium",
                color: "text-strong",
                className: tW.P,
                children: [r, t.should_submit_data && (0, n.jsx)("span", { className: tW.m, children: "*" })],
            }),
            (0, n.jsx)(tH.z, { value: u, onChange: x, options: m }),
        ],
    });
};
var tz = l(692612);
function tK(e) {
    let { children: t, title: l } = e;
    return (0, n.jsxs)("div", {
        className: tz.kL,
        children: [
            (0, n.jsx)(b.D, {
                className: tz.wx,
                variant: "body-sm/semibold",
                children: l ?? D.intl.string(D.t["k+QA9N"]),
            }),
            (0, n.jsx)("div", { className: tz.uk, children: t }),
        ],
    });
}
var tQ = l(157559),
    t$ = l(794967);
let tq = (e) => {
    let { application: t, reportId: l } = e,
        [a, s] = i.useState(!1),
        [r, d] = i.useState(!1),
        u = (0, W.bG)([tf.Ay, en.A], () => en.A.getChannel(tf.Ay.getChannelId())?.guild_id),
        [c, m] = i.useState(null);
    (i.useEffect(() => {
        null != c && (s(!0), d(!0));
    }, [c]),
        i.useEffect(() => {
            if (null == u) return;
            let e = !1;
            return (
                (async () => {
                    let l = null;
                    try {
                        l = await (0, t$.c)(u);
                    } catch {}
                    if (e || null == l) return;
                    let n = l.find((e) => e.application?.id === t.id);
                    null != n && m(n);
                })(),
                () => {
                    e = !0;
                }
            );
        }, [u, t.id]));
    let x = i.useCallback(() => {
            (d(!1),
                o.Ay.trackWithMetadata(es.HAw.IAR_REMOVE_APP_BUTTON_CLICKED, {
                    guild_id: u,
                    application_id: t.id,
                    report_id: l,
                }),
                null != u &&
                    null != c &&
                    tv.A.disableIntegration(u, c.id).catch(() => {
                        tQ.A.show({ title: D.intl.string(D.t.wYqMmI), body: D.intl.string(D.t.A4Mnst) });
                    }));
        }, [t.id, u, c, l]),
        h = (0, W.bG)([eW.A, e4.A], () => {
            let e = e4.A.getGuild(u);
            if (null == e) return !1;
            let l = eW.A.can(es.xBc.MANAGE_GUILD, e),
                n = null == t.bot || eW.A.canManageUser(es.xBc.MANAGE_GUILD, t.bot.id, e);
            return l && n;
        });
    return null != t && null != u && a && h
        ? (0, n.jsx)(el.PQ, {
              title: D.intl.string(D.t["WV/CsH"]),
              description: D.intl.string(D.t["FlcC+3"]),
              buttonText: r ? D.intl.string(D.t.aCJlq4) : D.intl.string(D.t["6I1F3i"]),
              buttonDisabled: !r,
              onButtonPress: x,
              buttonVariant: r ? "critical-primary" : "secondary",
          })
        : null;
};
var tY = l(123292),
    tZ = l(780964),
    tJ = l(766075),
    tX = l(633423);
function t0(e) {
    let { title: t, description: l, onButtonClick: a, trackSettingsUpsellsAction: s } = e,
        [r, o] = i.useState(!1);
    return (
        (0, d.Ay)(() => {
            s(h.lJ.SETTINGS_UPSELLS_VIEWED);
        }),
        (0, n.jsx)(el.PQ, {
            title: t,
            description: l,
            buttonText: r ? D.intl.string(D.t["h+WsPb"]) : D.intl.string(D.t.A8t4Nf),
            buttonDisabled: r,
            onButtonPress: () => {
                (a(), o(!0), s(h.lJ.SETTINGS_UPSELLS_APPLY_CLICKED));
            },
        })
    );
}
function t1(e) {
    var t;
    let { settingsUpsells: l, channelId: a, onModalClose: s, reportId: r, reportType: d, reportSubType: u } = e,
        c = (0, W.bG)([en.A], () => en.A.getChannel(a)),
        m =
            ((t = c?.type),
            i.useMemo(
                () =>
                    l
                        .map((e) => {
                            var l, n;
                            let i;
                            return (
                                (l = e),
                                (n = t),
                                !(function (e, t) {
                                    let { predicate: l, eligibleChannelTypes: n } = e,
                                        i = null == l || l?.() === !0,
                                        a = null == t || null == n || n.includes(t);
                                    return i && a;
                                })((i = U[l]), n)
                                    ? null
                                    : i
                            );
                        })
                        .filter(I.Vq),
                [l, t],
            )),
        x = (0, h.Mw)(d, u, r);
    return 0 === m.length
        ? null
        : (0, n.jsxs)("div", {
              className: tX.kL,
              children: [
                  (0, n.jsx)(b.D, {
                      variant: "body-sm/semibold",
                      className: tX.wx,
                      children: D.intl.string(D.t["1yxTIJ"]),
                  }),
                  (0, n.jsx)("div", {
                      className: tX.uk,
                      children: m.map((e, t) => {
                          let { getTitle: i, getDescription: a, onApply: s } = e;
                          return (0, n.jsx)(
                              t0,
                              { title: i(), description: a(), onButtonClick: s, trackSettingsUpsellsAction: x(l[t]) },
                              t,
                          );
                      }),
                  }),
                  (0, n.jsx)(tY.Q, {
                      text: D.intl.string(D.t.olebGx),
                      onClick: () => {
                          ((0, tJ.openUserSettings)(tZ.WebUserSettings.MESSAGING_PERMISSIONS_PANEL),
                              s(),
                              o.Ay.trackWithMetadata(es.HAw.IAR_SETTINGS_UPSELLS_ACTION, {
                                  report_id: r,
                                  report_type: d.name,
                                  report_subtype: u,
                                  action: h.lJ.SETTINGS_UPSELLS_GO_TO_SETTINGS_LINK_CLICKED,
                              }));
                      },
                  }),
              ],
          });
}
var t3 = l(858899),
    t4 = l(899847);
let t8 = (e) => {
    let { parents: t } = e,
        [l, a] = i.useState(!1),
        s = i.useCallback(() => {
            (0, t4.Xz)()
                .then(() => {
                    ((0, t3.P0)({
                        text: D.intl.formatToPlainString(D.t.wr4IT5, {
                            count: t.length,
                            parent1: t[0].username,
                            parent2: t[1]?.username,
                            parent3: t[2]?.username,
                        }),
                        variant: "success",
                    }),
                        a(!0));
                })
                .catch(() => {
                    et.A.showFailedToast();
                });
        }, [t]);
    if (0 === t.length) return null;
    let r = D.intl.formatToPlainString(D.t.HqyWeO, {
        count: t.length,
        parent1: t[0].username,
        parent2: t[1]?.username,
        parent3: t[2]?.username,
    });
    return (0, n.jsx)(el.PQ, {
        title: r,
        description: D.intl.string(D.t["5l/hlt"]),
        buttonText: l ? D.intl.string(D.t.ntuuk7) : D.intl.string(D.t["sYdX/H"]),
        buttonDisabled: l,
        onButtonPress: s,
    });
};
var t2 = l(737973);
let t6 = (e) => {
    let { stageInstance: t } = e,
        l = e4.A.getGuild(t.guild_id);
    return null == l
        ? null
        : (0, n.jsxs)("div", {
              className: t2.kL,
              children: [
                  (0, n.jsx)(b.D, {
                      className: t2.wx,
                      variant: "heading-xs/medium",
                      children: D.intl.string(D.t.InbJ8x),
                  }),
                  (0, n.jsxs)("div", {
                      className: t2.bo,
                      children: [
                          (0, n.jsxs)("div", {
                              className: t2.OA,
                              children: [
                                  (0, n.jsx)(e3.Ay, { guild: l, size: e3.Ay.Sizes.MINI, className: t2.$f }),
                                  (0, n.jsx)(A.E, {
                                      color: "text-default",
                                      variant: "body-sm/normal",
                                      children: l.name,
                                  }),
                              ],
                          }),
                          (0, n.jsx)(A.E, { variant: "body-md/semibold", color: "text-strong", children: t.topic }),
                      ],
                  }),
              ],
          });
};
var t9 = l(810685),
    t5 = l(336621);
let t7 = (e) => {
    let { element: t } = e;
    return t?.type !== "success"
        ? null
        : (0, n.jsx)("div", {
              className: t5.t,
              children: (0, n.jsx)(t9.M, { alt: "", ariaHidden: !0, role: "presentation" }),
          });
};
var le = l(709531);
function lt(e) {
    let {
            element: {
                data: { header: t, body: l, is_localized: a },
            },
            bodyVariant: s = "body-md/normal",
        } = e,
        r = i.useMemo(() => S.A.reactParserFor({ ...S.A.defaultRules, link: eS }), []);
    return a && (null != t || null != l)
        ? (0, n.jsxs)("div", {
              children: [
                  null != t &&
                      (0, n.jsx)(b.D, {
                          variant: "heading-sm/semibold",
                          color: "text-default",
                          className: le.w,
                          children: t,
                      }),
                  null != l && (0, n.jsx)(A.E, { variant: s, color: "text-subtle", className: le.r, children: r(l) }),
              ],
          })
        : null;
}
var ll = l(957565),
    ln = l(65489);
function li(e) {
    let {
            element: {
                data: { title: t, body: l, sms: a, is_localized: s },
            },
        } = e,
        [r, d] = i.useState(!1),
        o = i.useRef(S.A.reactParserFor(S.A.defaultRules));
    return s
        ? (0, n.jsxs)("div", {
              className: ln.kL,
              children: [
                  (0, n.jsx)(b.D, {
                      variant: "heading-xs/semibold",
                      color: "text-default",
                      className: ln.wx,
                      children: t,
                  }),
                  (0, n.jsx)(A.E, { variant: "body-sm/normal", className: ln.G3, children: o.current(l) }),
                  (0, n.jsx)("div", {
                      children: (0, n.jsxs)("div", {
                          className: em()(ln.GH, { [ln.pG]: r }),
                          children: [
                              (0, n.jsx)(A.E, {
                                  variant: "body-md/normal",
                                  selectable: !0,
                                  className: ln.Kk,
                                  children: a,
                              }),
                              (0, n.jsx)("div", {
                                  "data-button-hoisted-classname-wrapper": !0,
                                  className: ln.__invalid_trailingButton,
                                  children: (0, n.jsx)(B.$, {
                                      variant: "secondary",
                                      size: "sm",
                                      text: r ? D.intl.string(D.t.t5VZ88) : D.intl.string(D.t.OpuAlK),
                                      onClick: function () {
                                          (0, ll.C)(a, () => d(!0));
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
var la = l(778712),
    ls = l(730134),
    lr = l(243899);
let ld = (e) => {
    let { user: t } = e;
    return (0, n.jsxs)("div", {
        className: lr.kL,
        children: [
            (0, n.jsx)(b.D, { className: lr.wx, variant: "heading-xs/medium", children: D.intl.string(D.t.Rsth7z) }),
            (0, n.jsx)("div", {
                className: lr.f1,
                children: (0, n.jsxs)("div", {
                    className: lr.eF,
                    children: [
                        (0, n.jsx)(ls.A, { className: lr.Hk, user: t, size: la._3.SIZE_40 }),
                        (0, n.jsxs)("div", {
                            children: [
                                null != t.globalName &&
                                    (0, n.jsx)(A.E, {
                                        variant: "body-md/semibold",
                                        color: "text-strong",
                                        children: t.globalName,
                                    }),
                                (0, n.jsx)(A.E, {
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
var lo = l(333233);
function lu(e) {
    let { channel: t } = e,
        l = (0, tA.Ay)(t),
        i = (0, W.bG)([e4.A], () => e4.A.getGuild(t.guild_id));
    return null == i
        ? null
        : (0, n.jsxs)("div", {
              className: lo.kL,
              children: [
                  (0, n.jsx)(b.D, {
                      variant: "heading-xs/medium",
                      color: "text-default",
                      children: D.intl.string(D.t["EkdZ+M"]),
                  }),
                  (0, n.jsxs)("div", {
                      className: lo.Nr,
                      children: [
                          (0, n.jsx)(e3.Ay, { guild: i, size: e3.Ay.Sizes.MEDIUM, active: !0 }),
                          (0, n.jsxs)("div", {
                              className: lo.Qq,
                              children: [
                                  (0, n.jsxs)("div", {
                                      className: lo.HA,
                                      children: [
                                          (0, n.jsx)(tu.VoiceNormalIcon, {
                                              size: "xs",
                                              color: "currentColor",
                                              className: lo.Kk,
                                          }),
                                          (0, n.jsx)(A.E, {
                                              variant: "body-sm/semibold",
                                              color: "text-strong",
                                              lineClamp: 1,
                                              children: l,
                                          }),
                                      ],
                                  }),
                                  (0, n.jsx)(A.E, {
                                      variant: "body-xs/medium",
                                      color: "text-muted",
                                      lineClamp: 1,
                                      children: i.name,
                                  }),
                              ],
                          }),
                      ],
                  }),
              ],
          });
}
var lc = l(623291),
    lm = l(287809),
    lx = l(818972);
let lh = (e) => {
        let { widget: t, userId: l } = e,
            i = (0, W.bG)([lm.default], () => lm.default.getUser(l));
        return null == i
            ? null
            : (0, n.jsxs)("div", {
                  className: lx.k,
                  children: [
                      (0, n.jsx)(b.D, {
                          className: lx.w,
                          variant: "heading-xs/medium",
                          children: D.intl.string(D.t.SpsnDY),
                      }),
                      (0, n.jsx)(lc.u, { widget: t, user: i, allowEditing: !1, disableInteraction: !0 }),
                  ],
              });
    },
    lg = [
        "ignore_users",
        "block_users",
        "leave_guild",
        "leave_voice_call",
        "delete_message",
        "deauthorize_app",
        "share_with_parents",
    ],
    lp = ["user_urf", "message_urf", "guild_urf", "media_takedown"];
function lv(e, t) {
    let { elements: l } = e;
    return l.find((e) => {
        let { type: l } = e;
        return l === t;
    });
}
function l_(e) {
    return null != e && "" !== e;
}
function lb(e, t) {
    let { elements: l } = e;
    return l.filter((e) => {
        let { type: l } = e;
        return l === t;
    });
}
let lj = (e) => {
    let {
            node: t,
            reportType: l,
            reportSubType: a,
            history: r,
            onSelectChild: d,
            onModalClose: o,
            onSubmit: u,
            onNavigateToNode: c,
            multiSelect: m,
            reportId: g,
            textInput: I,
            initialErrorMessage: C,
            headerId: k,
            isSlideReady: M,
        } = e,
        R = lv(t, "checkbox"),
        O = lv(t, "text_line_resource"),
        w = lb(t, "external_link"),
        L = lb(t, "free_text"),
        G = lb(t, "dropdown"),
        P = lv(t, "country_select"),
        B = lv(t, "inline_notice"),
        W = lb(t, "radio_group"),
        F = lv(t, "text"),
        z = lv(t, "content_url_input"),
        K = lv(t, "info_rows"),
        Q = p.x.REPORT_TO_MOD.has(l.name),
        $ = l.name === x.tY.MEDIA_TAKEDOWN,
        q = "voice_call" === l.name,
        [Y, Z] = i.useState(!1),
        [J, ee] = i.useState(!1),
        [et, el] = i.useState(C ?? ""),
        [en, ei] = i.useState(() => ({})),
        [ea, ed] = i.useState(() => ({})),
        eo = i.useRef(null),
        ec = i.useRef(null),
        em = i.useRef(null),
        ex = i.useMemo(() => ("message" === l.name ? l.record.channel_id : void 0), [l]),
        eh = i.useCallback(
            (e) => ({
                nodeRef: t.id,
                destination: e,
                textInput: null != L || null != G || null != P || W.length > 0 || null != z ? ea : void 0,
                multiSelect: null != R ? { name: R.name, state: en } : void 0,
            }),
            [t, L, G, P, W, z, R, en, ea],
        ),
        eg = i.useMemo(
            () =>
                (0, h.ks)(
                    {
                        freeTextElements: L,
                        dropdownElements: G,
                        countrySelectElement: P,
                        radioGroupElements: W,
                        multiSelectElement: R,
                        contentUrlInputElement: z,
                    },
                    { textInput: ea, multiSelect: en },
                ),
            [L, G, P, W, R, z, ea, en],
        ),
        ev = i.useCallback(
            (e, t) => {
                let l = { ...en };
                (e in en ? delete l[e] : (l[e] = t), ei(l));
            },
            [en],
        ),
        e_ = i.useCallback(
            function (e, t) {
                let l = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
                    n = arguments.length > 3 ? arguments[3] : void 0,
                    i = arguments.length > 4 ? arguments[4] : void 0,
                    a = { ...ea };
                ((a[e] = { value: t, isValid: l }),
                    null != n && (null != i && "" !== i ? (a[n] = { value: i, isValid: l }) : delete a[n]),
                    ed(a));
            },
            [ea],
        ),
        ej = i.useCallback(
            (e) => {
                d(eh(e));
            },
            [d, eh],
        );
    (i.useEffect(() => {
        (null != m && ei(m), null != I && ed(I));
    }, [m, I]),
        i.useEffect(() => {
            null != C && el(C);
        }, [C]),
        i.useEffect(() => {
            if ("" !== et) {
                let e = setTimeout(() => {
                    let e = eo.current?.parentElement;
                    null != e && e.scrollTo({ top: e.scrollHeight, behavior: "smooth" });
                }, 50);
                return () => clearTimeout(e);
            }
        }, [et]),
        i.useEffect(() => {
            if (null != R) {
                let e = R.data;
                if (null != e) for (let [t, l, n, i] of e) i && ei((e) => ({ ...e, [t]: l }));
            }
        }, [R]));
    let eA = i.useCallback(
            (e) => {
                switch (e) {
                    case es.t02.UNKNOWN_TIDA_CONTENT: {
                        let e = D.intl.string(D.t["2EPoxE"]);
                        (el(e), c?.("MEDIA_TAKEDOWN_CONTENT_DETAILS", e));
                        break;
                    }
                    case es.t02.INVALID_SIGNATURE_MISMATCH:
                        el(D.intl.string(D.t.kXrnQM));
                        break;
                    case es.t02.INVALID_FORM_BODY:
                        el(D.intl.string(D.t.VjAAuP));
                        break;
                    default:
                        Q ? el(D.intl.string(V.default.psKFdJ)) : el(D.intl.string(D.t.h6D8Vy));
                }
            },
            [Q, c],
        ),
        ef = i.useCallback(() => {
            let t = ["", e.successNodeId];
            u(eh(t))
                .then(() => {
                    (el(""), ej(t));
                })
                .catch((e) => {
                    eA(e.body?.code);
                })
                .finally(() => {
                    Z(!1);
                });
        }, [e.successNodeId, eh, u, ej, eA]),
        eN = i.useCallback(
            (e) => {
                switch (e.type) {
                    case "done":
                    case "cancel":
                        o();
                        break;
                    case "next":
                        ej(["", e.target]);
                        break;
                    case "submit":
                        (Z(!0), ef());
                }
            },
            [o, ej, ef],
        ),
        ey = i.useCallback(
            (e) => {
                if ("Enter" === e.key && !eg && !Y && null != t.button) {
                    let l = e.target;
                    l !== ec.current &&
                        l !== eo.current &&
                        "BUTTON" !== l.tagName &&
                        "A" !== l.tagName &&
                        "button" !== l.getAttribute("role") &&
                        "link" !== l.getAttribute("role") &&
                        (e.preventDefault(), eN(t.button));
                }
            },
            [eg, Y, t.button, eN],
        );
    (i.useEffect(() => {
        let e;
        if (!0 !== M) return;
        if ("" !== et) {
            null != eo.current && ((eo.current.tabIndex = -1), eo.current.focus());
            return;
        }
        if (null != ec.current) {
            ((ec.current.tabIndex = -1), ec.current.focus());
            return;
        }
        let l =
            ((e = lv(t, "text")?.data),
            [
                "" !== t.header ? t.subheader : null,
                t.info,
                e?.is_localized === !0 ? e.header : null,
                e?.is_localized === !0 ? e.body : null,
            ]
                .filter(l_)
                .map((e) => (0, v.$)(S.A.parseToAST(e)))
                .join(". "));
        ("" !== l && _.O.announce(l, "polite"), em.current?.focus());
    }, [M, et, t]),
        i.useEffect(() => {
            t.is_auto_submit && !J && (ee(!0), u(eh(["", t.id])));
        }, [t.is_auto_submit, J, u, eh, t.id]));
    let eS = i.useMemo(() => {
            var e;
            let t;
            return null != a
                ? ((e = a),
                  (t = []),
                  Object.entries(U).forEach((l) => {
                      let [n, i] = l;
                      (null == i.eligibleReportSubtypes || i.eligibleReportSubtypes.includes(e)) && t.push(n);
                  }),
                  0 === t.length ? null : t)
                : null;
        }, [a]),
        eE = null != lv(t, "ignore_users") && ("message" === l.name || "first_dm" === l.name || "user" === l.name),
        eT = (0, T.Z)(),
        eI = (0, E.GR)(),
        eC = eT && eI.length > 0 && null != lv(t, "share_with_parents"),
        ek = lv(t, "success"),
        eM = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(t7, { element: ek }),
                (0, n.jsx)(ti, { node: t, isModeratorReport: Q, isTidaReport: $, hideTitle: !0, hideSubmitInfo: q }),
                (0, n.jsx)(tr, { node: t }),
            ],
        });
    return (0, n.jsxs)("div", {
        className: ep.kL,
        onKeyDown: ey,
        children: [
            (0, n.jsx)("div", {
                className: ep.U1,
                children:
                    null != t.header && "" !== t.header
                        ? (0, n.jsx)(b.D, {
                              ref: ec,
                              variant: "heading-lg/semibold",
                              color: "text-strong",
                              id: k,
                              children: t.header,
                          })
                        : null,
            }),
            (0, n.jsx)("div", { className: ep.b, children: (0, n.jsx)(j.J, { buttonRef: em, onClick: o }) }),
            null == ek &&
                (0, n.jsx)(s.rQ, {
                    "data-migration-pending": !0,
                    separator: !1,
                    direction: y.A.Direction.VERTICAL,
                    className: ep.wx,
                    children: eM,
                }),
            (0, n.jsxs)(s.$m, {
                "data-migration-pending": !0,
                className: ep.rf,
                children: [
                    null != ek && (0, n.jsx)("div", { className: ep.lM, children: eM }),
                    null != O && (0, n.jsx)(li, { element: O }),
                    null != F && !q && (0, n.jsx)(lt, { element: F }),
                    null != lv(t, "message_preview") &&
                        ("message" === l.name || "first_dm" === l.name || "report_to_mod_message" === l.name) &&
                        (0, n.jsx)(tR, { message: l.record }),
                    null != lv(t, "user_preview") && "user" === l.name ? (0, n.jsx)(ld, { user: l.record }) : null,
                    null != lv(t, "widget_preview") && "widget" === l.name
                        ? (0, n.jsx)(lh, { widget: l.widget, userId: l.user_id })
                        : null,
                    null != lv(t, "guild_preview") && "guild" === l.name ? (0, n.jsx)(te, { guild: l.record }) : null,
                    null != lv(t, "channel_preview") &&
                        "voice_call" === l.name &&
                        (0, n.jsx)(lu, { channel: l.record }),
                    null != F &&
                        q &&
                        (0, n.jsx)("div", {
                            className: ep.qF,
                            children: (0, n.jsx)(lt, { element: F, bodyVariant: "body-sm/normal" }),
                        }),
                    null != K && (0, n.jsx)(tx, { element: K }),
                    null != lv(t, "breadcrumbs") && (0, n.jsx)(eu, { isModeratorReport: Q, history: r }),
                    q &&
                        t.button?.type === "submit" &&
                        (0, n.jsx)(A.E, {
                            variant: "body-sm/normal",
                            color: "text-subtle",
                            className: ep.qF,
                            children: D.intl.format(D.t.Q0tSKT, {}),
                        }),
                    (function (e) {
                        let { elements: t } = e;
                        return t.some((e) => {
                            let { type: t } = e;
                            return lg.includes(t);
                        });
                    })(t) &&
                        (0, n.jsxs)(tK, {
                            children: [
                                eE &&
                                    (0, n.jsx)(ta, {
                                        user: "user" === l.name ? l.record : l.record.author,
                                        channelId: ex,
                                        reportId: g,
                                    }),
                                eC && (0, n.jsx)(t8, { parents: eI }),
                                null != lv(t, "block_users") &&
                                    ("message" === l.name ||
                                        "first_dm" === l.name ||
                                        "user" === l.name ||
                                        "report_to_mod_message" === l.name ||
                                        ("application" === l.name && null != l.record.bot)) &&
                                    (0, n.jsx)(er, {
                                        user:
                                            "application" === l.name
                                                ? l.record.bot
                                                : "user" === l.name
                                                  ? l.record
                                                  : l.record.author,
                                        channelId: ex,
                                        reportId: g,
                                        reportType: l,
                                    }),
                                !eE &&
                                    null != lv(t, "mute_users") &&
                                    ("message" === l.name ||
                                        "first_dm" === l.name ||
                                        "user" === l.name ||
                                        "report_to_mod_message" === l.name) &&
                                    (0, n.jsx)(tV, {
                                        user: "user" === l.name ? l.record : l.record.author,
                                        channelId: ex,
                                        reportId: g,
                                    }),
                                null != lv(t, "delete_message") &&
                                    ("message" === l.name || "report_to_mod_message" === l.name) &&
                                    (0, n.jsx)(eF, { message: l.record, reportId: g }),
                                null != lv(t, "leave_voice_call") &&
                                    "voice_call" === l.name &&
                                    (0, n.jsx)(tN, { channel: l.record, reportId: g }),
                                null != lv(t, "leave_guild") &&
                                    "guild" === l.name &&
                                    (0, n.jsx)(t_, { guildId: l.record.id, reportId: g }),
                                null != lv(t, "leave_guild") &&
                                    "voice_call" === l.name &&
                                    null != l.record.guild_id &&
                                    (0, n.jsx)(t_, {
                                        guildId: l.record.guild_id,
                                        reportId: g,
                                        buttonIcon: f.DoorExitIcon,
                                    }),
                                null != lv(t, "deauthorize_app") &&
                                    "application" === l.name &&
                                    (0, n.jsx)(eB, { application: l.record, reportId: g }),
                                null != lv(t, "deauthorize_app") &&
                                    "application" === l.name &&
                                    (0, n.jsx)(tq, { application: l.record, reportId: g }),
                            ],
                        }),
                    null != lv(t, "settings_upsells") &&
                        ("message" === l.name || "report_to_mod_message" === l.name) &&
                        null != eS &&
                        (0, n.jsx)(t1, {
                            settingsUpsells: eS,
                            channelId: l.record.channel_id,
                            onModalClose: o,
                            reportId: g,
                            reportType: l,
                            reportSubType: a,
                        }),
                    null != lv(t, "channel_preview") &&
                        "stage_channel" === l.name &&
                        (0, n.jsx)(t6, { stageInstance: l.record }),
                    null != lv(t, "guild_scheduled_event_preview") &&
                        "guild_scheduled_event" === l.name &&
                        (0, n.jsx)(tl, { event: l.record }),
                    null != lv(t, "guild_directory_entry_preview") &&
                        "guild_directory_entry" === l.name &&
                        (0, n.jsx)(e2, { entry: l.record }),
                    null != lv(t, "guild_discovery_preview") &&
                        "guild_discovery" === l.name &&
                        (0, n.jsx)(e5, { entry: l.record }),
                    null != lv(t, "app_preview") && "application" === l.name && (0, n.jsx)(X, { entry: l.record }),
                    null != R && (0, n.jsx)(tG, { element: R, onChange: ev, state: en }),
                    lp.includes(l.name) && null != z && (0, n.jsx)(eO, { element: z, onChange: e_, state: ea }),
                    lp.includes(l.name) &&
                        null != G &&
                        G.length > 0 &&
                        (0, n.jsx)("div", { children: (0, n.jsx)(eQ, { elements: G, onChange: e_, state: ea }) }),
                    W.map((e) => (0, n.jsx)(tF, { element: e, onChange: e_, state: ea }, e.name)),
                    null != B &&
                        (function (e, t, l) {
                            let { visible_when: n } = e.data;
                            if (null == n) return !0;
                            let i =
                                null != n.element_name
                                    ? t.elements.find((e) => {
                                          let { name: t } = e;
                                          return t === n.element_name;
                                      })
                                    : lv(t, n.element_type);
                            return null != i && l?.[i.name]?.value === n.value;
                        })(B, t, ea) &&
                        (0, n.jsx)(tg, { element: B }),
                    null != P && (0, n.jsx)(eG, { element: P, onChange: e_, state: ea }),
                    lp.includes(l.name) &&
                        null != L &&
                        L.length > 0 &&
                        (0, n.jsx)(e1, { elements: L, onChange: e_, state: ea }),
                    ((null != t.children && t.children.length > 0) || (null != w && w.length > 0)) &&
                        (0, n.jsxs)("div", {
                            className: ep.qI,
                            children: [
                                (0, n.jsx)(eb, { node: t, onSelectChild: ej, nodeMap: e.nodeMap }),
                                null != w && w.length > 0 ? (0, n.jsx)(eJ, { elements: w }) : null,
                            ],
                        }),
                    "" !== et
                        ? (0, n.jsx)("div", {
                              ref: eo,
                              children: (0, n.jsx)(N.w, { type: "critical", message: et, role: "alert" }),
                          })
                        : null,
                ],
            }),
            (0, n.jsx)(H, {
                button: t.button,
                submitting: Y,
                disableNext: eg,
                isModeratorReport: Q,
                onClick: eN,
                onBackClicked: e.onNavigateBack,
                canNavigateBack: r.length > 0,
                className: ep.qr,
            }),
        ],
    });
};
var lA = l(543829);
let lf = (e) => {
    let {
            reportType: t,
            menu: l,
            voiceCallMediaSessionId: p,
            initialReportId: v,
            modalProps: _,
            onSubmit: b,
            onNavigate: j,
            emailToken: A,
            isAuthenticated: f = !0,
        } = e,
        N = (0, u.GV)(),
        { nodes: y, root_node_id: S, success_node_id: E, fail_node_id: T } = l,
        [I, C] = i.useState(S),
        [k, M] = i.useState(S),
        [D, R] = i.useState(void 0),
        [O, w] = i.useState(void 0),
        [L, G] = i.useState([]),
        [U, P] = i.useState(v),
        [B, V] = i.useState(void 0),
        [H, W] = i.useState(void 0);
    (0, d.Ay)(() => {
        (0, m.VE)();
    });
    let F = (e) => {
        let { destination: l } = e,
            [, n] = l,
            i = y[n];
        if (void 0 === i) return void c.A.increment({ name: a.K.IN_APP_REPORT_NAVIGATE_TO_NONEXISTENT_NODE });
        if (i.elements.some((e) => "skip" === e.type) && i.button?.type === "next")
            return F({ ...e, destination: ["", i.button.target] });
        if (
            (G([...L, e]),
            null != i.key && j?.(i.key),
            R(void 0),
            w(void 0),
            t.name === x.t0.MESSAGE || t.name === x.t0.FIRST_DM)
        ) {
            let e = t.record.id;
            o.Ay.trackWithMetadata(es.HAw.IAR_NAVIGATE, {
                message_id: e,
                content_type: t.name,
                report_sub_type: i.report_type,
                current_node: y[I].id,
                next_node: i.id,
            });
        }
        C(n);
    };
    async function z(e) {
        let n = f ? await (0, h.zC)(l, t, [...L, e]) : await (0, h.bo)(l, t, [...L, e], A),
            i = n?.body?.report_id;
        (null != i && (P(i), (0, g.hi)(p, i)), V(y[e.nodeRef].report_type), b?.(i));
    }
    function K() {
        if (L.length < 1) return;
        let e = [...L],
            l = e.pop(),
            n = l?.nodeRef ?? S;
        if (t.name === x.t0.MESSAGE || t.name === x.t0.FIRST_DM) {
            let e = t.record.id;
            o.Ay.trackWithMetadata(es.HAw.IAR_NAVIGATE, {
                message_id: e,
                content_type: t.name,
                report_sub_type: y[n].report_type,
                current_node: y[I].id,
                next_node: y[n].id,
            });
        }
        (R(l?.multiSelect?.state), w(l?.textInput), C(n), G(e), j?.(".."));
    }
    let Q = i.useCallback(
        (e, t) => {
            let l;
            for (let t in y) {
                let n = y[t];
                if (n.key === e) {
                    l = n;
                    break;
                }
            }
            if (null == l) return;
            let n = L.findIndex((e) => e.nodeRef === l.id);
            if (n >= 0) {
                let e = L.slice(0, n),
                    t = L[n];
                (w(t?.textInput), R(t?.multiSelect?.state), G(e));
            } else (G([]), w(void 0), R(void 0));
            (W(t), C(l.id));
        },
        [y, L],
    );
    i.useEffect(() => {
        null != H && W(void 0);
    }, [H]);
    let $ = i.useMemo(() => {
        let e = [],
            t = [];
        for (let l in y) {
            let n = y[l];
            if (n.id !== E && n.id !== T && n.id !== S) {
                if (n.key.endsWith("_SUBMIT") || n.button?.type === "submit") {
                    t.push(n);
                    continue;
                }
                if ((e.push(n), n.button?.type === "next")) {
                    let t = n.button?.target,
                        l = e.indexOf(y[t]);
                    -1 !== l && (e.splice(l, 1), e.push(y[t]));
                }
            }
        }
        return [...new Set([y[S], ...e, ...t, y[E], y[T]])];
    }, [y, S, T, E]);
    return (0, n.jsx)(s.EO, {
        "data-migration-pending": !0,
        transitionState: _.transitionState,
        "aria-labelledby": N,
        parentComponent: "InAppReportModal",
        children: (0, n.jsx)(r.t, {
            width: 440,
            activeSlide: I,
            centered: !1,
            onSlideReady: M,
            children: $.map((e) =>
                (0, n.jsx)(
                    r.q,
                    {
                        id: e.id,
                        children: (0, n.jsx)("div", {
                            className: lA.B,
                            children: (0, n.jsx)(lj, {
                                node: e,
                                reportType: t,
                                reportSubType: B,
                                history: L,
                                onModalClose: _.onClose,
                                onSelectChild: F,
                                onNavigateBack: K,
                                onNavigateToNode: Q,
                                multiSelect: D,
                                textInput: O,
                                successNodeId: E,
                                failNodeId: T,
                                onSubmit: z,
                                reportId: U,
                                nodeMap: y,
                                initialErrorMessage: e.id === I ? H : void 0,
                                headerId: e.id === I ? N : void 0,
                                isSlideReady: k === e.id && e.id === I,
                            }),
                        }),
                    },
                    e.id,
                ),
            ),
        }),
    });
};
