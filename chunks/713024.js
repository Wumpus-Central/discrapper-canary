(t.r(n), t.d(n, { default: () => s4 }));
var s,
    l,
    a = t(477900),
    i = t(582128),
    r = t(292442),
    d = t(873298),
    o = t(305866),
    c = t(707554),
    u = t(756377),
    h = t(503698),
    m = t.n(h),
    g = t(284009),
    A = t.n(g),
    x = t(613412),
    f = t(837381),
    j = t(855986),
    I = t(866665),
    p = t(834730),
    y = t(289873),
    v = t(516521),
    N = t(43990),
    C = t(695366),
    E = t(646514),
    S = t(534514),
    M = t(825484),
    b = t(408278),
    R = t(789645),
    L = t(440971),
    _ = t(22231),
    T = t(99677),
    D = t(442433),
    k = t(138399),
    O = t(928039),
    G = t(793574),
    F = t(688810),
    w = t(139286),
    P = t(559106),
    K = t(939249),
    U = t(320448),
    H = t(778712),
    z = t(97808),
    B = t(812993),
    X = t(406810),
    V = t(397244),
    J = t(714114),
    Y = t(755388),
    Z = t(571694),
    W = t(47167),
    $ = t(713654),
    q = t(598104),
    Q = t(682163),
    ee = t(616356),
    en = t(734057),
    et = t(71393),
    es = t(290863),
    el = t(217366),
    ea = t(287809),
    ei = t(650583),
    er = t(792996),
    ed = t(545760);
let eo = { top: 8, bottom: 8, left: -4, right: -4 };
function ec(e) {
    let {
            channel: n,
            children: t,
            status: s,
            onClick: l,
            collapsed: i = !1,
            mentionCount: r,
            showLiveMentionCount: d,
            onToggleCollapse: o,
            itemId: c,
        } = e,
        u = (0, f.rm)(c);
    return (0, a.jsxs)("div", {
        className: ed.N1,
        children: [
            s,
            (0, a.jsx)(P.vN, {
                offset: eo,
                children: (0, a.jsxs)("div", {
                    className: m()(ed.ZO, { [ed.yZ]: i }),
                    ...u,
                    "data-recents-channel": n.id,
                    onKeyDown: function (e) {
                        if ((e.key === ei.dh.ENTER || e.key === ei.dh.SPACE) && e.target === e.currentTarget) {
                            (e.preventDefault(), l(e));
                            return;
                        }
                        null != o && ((e.key === ei.dh.ARROW_RIGHT && i) || (e.key === ei.dh.ARROW_LEFT && !i)) && o();
                    },
                    children: [
                        (0, a.jsx)(K.D, {
                            className: ed.YT,
                            onClick: l,
                            tabIndex: -1,
                            "aria-hidden": !0,
                            children: (0, a.jsx)(eu, { channel: n }),
                        }),
                        (0, a.jsx)(U.ChevronSmallRightIcon, { className: ed.ai, size: "xxs" }),
                        (0, a.jsx)(eh, { channel: n, onClick: l, mentionCount: r, showLiveMentionCount: d }),
                        t,
                    ],
                }),
            }),
        ],
    });
}
function eu(e) {
    let { channel: n } = e,
        t = (0, j.bG)([et.A], () => et.A.getGuild(n.guild_id));
    return null != t
        ? (0, a.jsx)(Q.Ay, { className: ed.Kk, guild: t, size: Q.Ay.Sizes.SMALL, showTooltip: !0, "aria-hidden": !0 })
        : n.isGroupDM()
          ? (0, a.jsx)(q.A, { channel: n, size: H._3.SIZE_32, "aria-hidden": !0 })
          : (0, a.jsx)(z.eu, { size: H._3.SIZE_32, src: (0, Z.Y)(n), "aria-hidden": !0 });
}
function eh(e) {
    let { channel: n, onClick: t, mentionCount: s, showLiveMentionCount: l } = e,
        i = (0, j.bG)([et.A], () => et.A.getGuild(n.guild_id)),
        r = (0, W.Ay)(n, !1),
        { isMentionLowImportance: d, displayMentionCount: o } = (0, j.cf)([el.Ay], () => ({
            isMentionLowImportance: el.Ay.getIsMentionLowImportance(n.id),
            displayMentionCount: l ? el.Ay.getMentionCount(n.id) : s,
        })),
        c = (0, $.gU)(n, i);
    return (0, a.jsxs)("div", {
        className: ed.yP,
        children: [
            (0, a.jsx)(S.D, {
                variant: "body-md/semibold",
                color: "text-default",
                className: ed.lz,
                children: (0, a.jsxs)(K.D, {
                    className: ed.Ru,
                    onClick: t,
                    children: [
                        n.isPrivate() || null == c ? null : (0, a.jsx)(c, { className: ed.j1, size: "xxs" }),
                        (0, a.jsx)("span", { className: ed.je, children: r }),
                        null != o && o > 0
                            ? (0, a.jsx)("div", {
                                  className: ed.qS,
                                  children: (0, a.jsx)(B.hV, {
                                      count: o,
                                      color: d
                                          ? E.A.colors.BACKGROUND_MOD_STRONG.css
                                          : E.A.colors.BACKGROUND_FEEDBACK_NOTIFICATION.css,
                                  }),
                              })
                            : null,
                    ],
                }),
            }),
            (0, a.jsx)(p.E, {
                color: "text-default",
                variant: "body-xs/normal",
                children: (0, a.jsx)(em, { channel: n, onClick: t }),
            }),
        ],
    });
}
function em(e) {
    let { channel: n, onClick: t } = e,
        s = (0, j.bG)([et.A], () => et.A.getGuild(n.guild_id)),
        l = (0, j.bG)([en.A], () => en.A.getChannel(n.parent_id)),
        i = (0, W.Ay)(l);
    if (n.isMultiUserDM())
        return (0, a.jsx)(a.Fragment, {
            children: er.intl.formatToPlainString(er.t.CxSA5N, { members: n.recipients.length + 1 }),
        });
    if (n.isPrivate()) return (0, a.jsx)(eg, { channel: n });
    let r = [s?.name, null != l ? i : null].filter((e) => null != e && "" !== e).join(" \u203A ");
    return "" !== r ? (0, a.jsx)(K.D, { className: m()(ed.je, ed.J5), onClick: t, children: r }) : null;
}
function eg(e) {
    let { channel: n } = e,
        {
            user: t,
            status: s,
            activities: l,
            applicationStream: i,
        } = (0, j.cf)([ea.default, es.A, ee.A], () => {
            let e = ea.default.getUser(n.getRecipientId());
            return {
                user: e,
                status: null != e ? es.A.getStatus(e.id) : null,
                activities: null != e ? es.A.getActivities(e.id) : null,
                applicationStream: null != e ? ee.A.getAnyStreamForUser(e.id) : null,
            };
        }),
        { voiceChannel: r } = (0, J.Ay)({ userId: t?.id });
    return (0, V.A)({ activities: l, status: s, applicationStream: i, voiceChannel: r })
        ? (0, a.jsx)(Y.A, { user: t, activities: l, applicationStream: i, voiceChannel: r, hideTooltip: !0 })
        : null;
}
function eA(e) {
    let { type: n, text: t } = e;
    return (0, a.jsxs)("div", {
        className: ed.h5,
        children: [
            "error" === n
                ? (0, a.jsx)(C.CircleErrorIcon, { size: "xs", color: "currentColor", className: ed.ik })
                : (0, a.jsx)(X.ClockIcon, { size: "xs", color: "currentColor" }),
            (0, a.jsx)(p.E, { variant: "body-sm/medium", color: "text-subtle", children: t }),
        ],
    });
}
var ex = t(642213),
    ef = t(636922),
    ej = t(253932),
    eI = t(576705),
    ep = t(927813),
    ey = t(704456),
    ev = t(85109);
t(321073);
var eN = t(403362),
    eC = t(741097),
    eE = t(470654);
function eS(e) {
    switch (e) {
        case u.Yf.BOOKMARK:
            return ev.A.getMessageBookmarks();
        case u.Yf.REMINDER:
            return ev.A.getMessageReminders();
        default:
            return ev.A.getSavedMessages();
    }
}
function eM(e) {
    return eS(e).map((e) => e.saveData);
}
var eb = t(606096),
    eR = t(803306),
    eL = t(432005),
    e_ = t(963852),
    eT = t(20851),
    eD = t(619019),
    ek = t(652215),
    eO = t(897781),
    eG = t(490611),
    eF = t(144273);
function ew(e) {
    let { type: n } = e,
        t = n === u.Yf.REMINDER,
        s = er.intl.string(t ? er.t.aUXxzT : er.t["2pAkDA"]),
        l = t
            ? "https://cdn.discordapp.com/assets/content/995c79565fdbe049160aefe22dc300af4abbae1146c475d5f8b3b8c85173aabc.svg"
            : eG.A;
    return (0, a.jsx)("div", {
        className: eO.kL,
        children: (0, a.jsxs)("div", {
            className: eO.vW,
            children: [
                (0, a.jsx)("img", { src: l, className: eO.Tn, alt: s }),
                (0, a.jsx)(S.D, {
                    className: eO.wx,
                    variant: "heading-xl/semibold",
                    color: "text-default",
                    children: er.intl.string(t ? er.t["5Iw19e"] : er.t["93WOd1"]),
                }),
                (0, a.jsx)("div", {
                    className: eO.rf,
                    children: (0, a.jsx)(p.E, {
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        children: er.intl.format(t ? er.t["E+qms7"] : er.t.legvTg, {
                            itemName: er.intl.string(t ? er.t.mJ3P0N : er.t.tpxJto),
                        }),
                    }),
                }),
                (0, a.jsx)(eP, { isReminder: t }),
            ],
        }),
    });
}
function eP(e) {
    let { isReminder: n } = e,
        t = i.useMemo(() => {
            let e = new eD.A({ id: "313338", username: er.intl.string(er.t.cqpybK), discriminator: "0000", bot: !1 }),
                n = eR.nj(e);
            return (
                null != n && (n.getAvatarURL = () => eF.A),
                [er.intl.string(er.t["h+KPxy"]), er.intl.string(er.t["63EVpI"]), er.intl.string(er.t["KT/TDX"])].map(
                    (t, s) => {
                        let l = (0, eL.rh)({
                            ...(0, e_.Ay)({ channelId: "1338", content: t }),
                            state: ek.cmJ.SENT,
                            id: "31338" + s,
                        });
                        return ((l.author = n ?? e), l);
                    },
                )
            );
        }, []);
    return (0, a.jsx)("div", {
        className: eO.qJ,
        "aria-hidden": !0,
        children: (0, a.jsx)("div", {
            className: eO.DZ,
            children: t.map((e, t) =>
                (0, a.jsxs)(
                    i.Fragment,
                    {
                        children: [
                            (0, a.jsx)(eT.A, {
                                message: e,
                                author: {
                                    nick: e.author.username,
                                    colorString: null,
                                    colorStrings: null,
                                    authorId: e.author.id,
                                },
                                isGroupStart: 0 === t,
                                disableInteraction: !0,
                            }),
                            0 === t
                                ? (0, a.jsxs)("div", {
                                      className: eO.MK,
                                      children: [
                                          (0, a.jsx)(eK, {
                                              icon: eb.BookmarkIcon,
                                              label: er.intl.string(er.t.tpxJto),
                                              highlighted: !n,
                                          }),
                                          (0, a.jsx)(eK, {
                                              icon: X.ClockIcon,
                                              label: er.intl.string(er.t.mJ3P0N),
                                              highlighted: n,
                                          }),
                                      ],
                                  })
                                : null,
                        ],
                    },
                    e.id,
                ),
            ),
        }),
    });
}
function eK(e) {
    let { icon: n, label: t, highlighted: s } = e;
    return (0, a.jsxs)("div", {
        className: m()(eO.KT, { [eO.$Y]: s }),
        children: [
            (0, a.jsx)(n, { size: "xs", color: "currentColor" }),
            (0, a.jsx)(p.E, { variant: "body-sm/medium", color: "text-default", children: t }),
        ],
    });
}
function eU(e) {
    let { reminder: n, throttledNow: t } = e,
        { dueInText: s, isOverdue: l } = (0, ey.Ce)({ dueAt: n?.saveData.dueAt, now: t, type: ey.kh.SHORT });
    return null == n.saveData.dueAt || null == s ? null : (0, a.jsx)(eA, { type: l ? "error" : "normal", text: s });
}
var eH = t(216623),
    ez = t(294002),
    eB = t(414676);
let eX = "Bookmarks",
    eV = "Reminders";
function eJ(e) {
    let { closePopout: n, type: t } = e,
        {
            savedMessages: s,
            fetchState: l,
            loadMore: r,
        } = (function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : u.Yf.ALL,
                [n, t] = i.useState(() => eM(e)),
                s = i.useRef(ev.A.getIsStale());
            (i.useEffect(() => {
                let n = ev.A.getLastChanged();
                function l() {
                    let l = ev.A.getLastChanged();
                    if (n !== l) {
                        if (((n = l), s.current && !ev.A.getIsStale())) {
                            ((s.current = !1), t(eM(e)));
                            return;
                        }
                        t((n) => {
                            let t = [...n],
                                s = new Map(eS(e).map((e) => [e.saveData.messageId, e]));
                            for (let e of n) s.has(e.messageId) ? s.delete(e.messageId) : t.splice(t.indexOf(e), 1);
                            for (let e of s.values()) t.push(e.saveData);
                            return t;
                        });
                    }
                }
                return (
                    ev.A.addChangeListener(l),
                    () => {
                        ev.A.removeChangeListener(l);
                    }
                );
            }, [e]),
                (0, eE.A)());
            let l = (0, eC.A)(e !== u.Yf.REMINDER);
            return {
                savedMessages: (0, j.yK)([ev.A], () =>
                    n.map((e) => ev.A.getSavedMessage(e.channelId, e.messageId)).filter(eN.Vq),
                ),
                ...l,
            };
        })(t),
        { remove: d, error: o } = (function () {
            let [e, n] = i.useState(null),
                t = i.useRef(!1),
                s = i.useRef(new Set());
            return (
                i.useEffect(
                    () => (
                        (t.current = !0),
                        () => {
                            t.current = !1;
                        }
                    ),
                    [],
                ),
                {
                    remove: i.useCallback(async (e) => {
                        if (!(!t.current || s.current.has(e.messageId))) {
                            (0 === s.current.size && n(null), s.current.add(e.messageId));
                            try {
                                await (0, eH.cf)(e);
                            } catch (e) {
                                t.current && n(e?.body?.message ?? er.intl.string(er.t.R0RpRX));
                            } finally {
                                s.current.delete(e.messageId);
                            }
                        }
                    }, []),
                    error: e,
                }
            );
        })(),
        c =
            null != o
                ? (0, a.jsx)(p.E, {
                      variant: "body-sm/medium",
                      color: "text-feedback-critical",
                      role: "alert",
                      className: ez.z3,
                      children: o,
                  })
                : null,
        h = l === u.Z7.LOADED_HAS_MORE,
        m = (0, j.bG)([ev.A], () => ev.A.getBookmarkCount()),
        g = t === u.Yf.BOOKMARK ? m : s.length,
        { analyticsLocations: A } = (0, F.Ay)(G.A.FOR_LATER_POPOUT);
    (0, w.A)(
        {
            type: x.ImpressionTypes.POPOUT,
            name: x.ImpressionNames.FOR_LATER_LIST_VIEWED,
            properties: { tab_type: t, total_count: g, overdue_count: ev.A.getOverdueMessageReminderCount() },
        },
        {},
        [g],
    );
    let I = i.useRef(null),
        C = i.useCallback(() => {
            let e = I.current?.getScrollerState();
            null != e && e.scrollHeight - e.scrollTop - e.offsetHeight < 250 && h && r();
        }, [h, r]),
        E = (0, O.A)("for-later", I);
    ((0, ex.xN)(I), (0, ex.yW)(t === u.Yf.BOOKMARK ? eX : eV));
    let [S, M] = i.useState(new Date());
    return (i.useEffect(() => {
        let e = setInterval(() => M(new Date()), ep.A.Millis.MINUTE);
        return () => {
            clearInterval(e);
        };
    }, []),
    0 === s.length)
        ? l === u.Z7.LOADING || h
            ? (0, a.jsxs)("div", {
                  className: ez.MY,
                  children: [c, (0, a.jsx)("div", { className: eB.Lq, children: (0, a.jsx)(y.y, {}) })],
              })
            : (0, a.jsxs)(F.f5, { value: A, children: [c, (0, a.jsx)(ew, { type: t })] })
        : (0, a.jsx)(F.f5, {
              value: A,
              children: (0, a.jsxs)("div", {
                  className: ez.MY,
                  children: [
                      c,
                      (0, a.jsx)(f.hD, {
                          navigator: E,
                          children: (0, a.jsx)(f.PR, {
                              children: (e) => {
                                  let { ref: t, ...i } = e;
                                  return (0, a.jsxs)(v.Ch, {
                                      ref: (e) => {
                                          ((I.current = e), (t.current = e?.getScrollerNode() ?? null));
                                      },
                                      className: eB.XG,
                                      onScroll: h ? C : void 0,
                                      ...i,
                                      children: [
                                          s.map((e) =>
                                              (0, a.jsx)(
                                                  eY,
                                                  { savedMessage: e, closePopout: n, throttledNow: S, onRemove: d },
                                                  e.saveData.messageId,
                                              ),
                                          ),
                                          l === u.Z7.LOADING
                                              ? (0, a.jsx)("div", { className: eB.Lq, children: (0, a.jsx)(y.y, {}) })
                                              : h
                                                ? (0, a.jsx)("div", {
                                                      className: ez.u9,
                                                      children: (0, a.jsx)(N.$, {
                                                          variant: "secondary",
                                                          size: "sm",
                                                          fullWidth: !0,
                                                          text: er.intl.string(er.t.XBlaiC),
                                                          onClick: r,
                                                      }),
                                                  })
                                                : null,
                                      ],
                                  });
                              },
                          }),
                      }),
                  ],
              }),
          });
}
function eY(e) {
    let { savedMessage: n, closePopout: t, throttledNow: s, onRemove: l } = e,
        r = (0, ey.vr)(n),
        d = i.useCallback(
            async (e) => {
                (await (0, ey.le)(n, r),
                    e.shiftKey || t(),
                    k.A.trackJump(n.saveData.channelId, n.saveData.messageId, null != n.saveData.dueAt ? eV : eX));
            },
            [t, n, r],
        ),
        o = (0, j.bG)(
            [eI.A],
            () => !!(r?.type === ek.rbe.UNKNOWN || r?.isPrivate()) || eI.A.can(ek.xBc.VIEW_CHANNEL, r),
        );
    return null != r && null != n.message && o
        ? (0, a.jsxs)("div", {
              className: eB.aP,
              children: [
                  (0, a.jsx)(ec, {
                      itemId: `header-${n.message.id}`,
                      channel: r,
                      onClick: (e) => {
                          (d(e), t());
                      },
                      collapsed: !1,
                      status: null != n.saveData.dueAt ? (0, a.jsx)(eU, { reminder: n, throttledNow: s }) : null,
                      children: (0, a.jsx)(M.e, {
                          size: "sm",
                          className: ed.GC,
                          children: (0, a.jsx)(eZ, { savedMessage: n, jumpToMessage: d, throttledNow: s, onRemove: l }),
                      }),
                  }),
                  (0, a.jsx)(
                      ef.A,
                      {
                          message: n.message,
                          channel: r,
                          className: eB.YD,
                          compact: ej.hH.getSetting(),
                          animateAvatar: !1,
                          trackAnnouncementViews: !0,
                          tabIndex: -1,
                      },
                      n.message.id,
                  ),
              ],
          })
        : (0, a.jsxs)("div", {
              className: m()(eB.aP, ez.tq),
              children: [
                  (0, a.jsxs)("div", {
                      className: ez.kb,
                      children: [
                          (0, a.jsx)("div", {
                              className: ez.Bx,
                              children: (0, a.jsx)(C.CircleErrorIcon, {
                                  size: "xxs",
                                  color: E.A.colors.INTERACTIVE_TEXT_ACTIVE,
                              }),
                          }),
                          (0, a.jsx)(S.D, {
                              variant: "body-md/semibold",
                              color: "text-default",
                              children:
                                  null != n.saveData.dueAt
                                      ? er.intl.string(er.t["wuQm+j"])
                                      : er.intl.string(er.t.o572Fe),
                          }),
                      ],
                  }),
                  (0, a.jsx)(M.e, {
                      size: "sm",
                      className: ed.GC,
                      children: (0, a.jsx)(I.m, {
                          text: er.intl.string(null != n.saveData.dueAt ? er.t["a6gcZ/"] : er.t.SvXS1Z),
                          ariaHidden: !0,
                          children: (0, a.jsx)(b.K, {
                              variant: "secondary",
                              "aria-label": er.intl.string(null != n.saveData.dueAt ? er.t["a6gcZ/"] : er.t.SvXS1Z),
                              size: "sm",
                              icon: R.XSmallIcon,
                              onClick: () => l(n.saveData),
                          }),
                      }),
                  }),
              ],
          });
}
function eZ(e) {
    let { savedMessage: n, jumpToMessage: s, throttledNow: l, onRemove: i } = e;
    A()(null != n.message, "Saved message must be cached for For Later action buttons");
    let r = er.intl.string(null != n.saveData.dueAt ? er.t["a6gcZ/"] : er.t.SvXS1Z),
        d = null != n.saveData.dueAt && l > n.saveData.dueAt,
        o = er.intl.string(d ? er.t.GtBCnz : er.t.vrbqs1);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            null != n.saveData.dueAt
                ? (0, a.jsx)(I.m, {
                      text: o,
                      ariaHidden: !0,
                      children: (0, a.jsx)(b.K, {
                          variant: "secondary",
                          "aria-label": o,
                          size: "sm",
                          icon: d ? L.BellZIcon : _.PencilIcon,
                          onClick: (e) =>
                              (0, D.L3)(e, async () => {
                                  let { MessageReminderEditMenu: e } = await t.e(954289).then(t.bind(t, 243656));
                                  return (t) =>
                                      (0, a.jsx)(e, {
                                          ...t,
                                          label: er.intl.string(d ? er.t.GtBCnz : er.t.roMu1H),
                                          message: n.message,
                                      });
                              }),
                      }),
                  })
                : null,
            (0, a.jsx)(I.m, {
                text: er.intl.string(er.t["+TSRGD"]),
                ariaHidden: !0,
                children: (0, a.jsx)(b.K, {
                    variant: "secondary",
                    "aria-label": er.intl.string(er.t["+TSRGD"]),
                    size: "sm",
                    icon: T.ChatArrowRightIcon,
                    onClick: (e) => s(e),
                }),
            }),
            (0, a.jsx)(I.m, {
                text: r,
                ariaHidden: !0,
                children: (0, a.jsx)(b.K, {
                    variant: "secondary",
                    "aria-label": r,
                    size: "sm",
                    icon: R.XSmallIcon,
                    onClick: () => i(n.saveData),
                }),
            }),
        ],
    });
}
var eW = t(164636),
    e$ = t(912592),
    eq = t(890856),
    eQ = t(761508),
    e0 = t(214947),
    e1 = t(711950),
    e3 = t(322387),
    e2 = t(912309),
    e6 = t(129230),
    e7 = t(198476);
function e8(e) {
    let { closePopout: n } = e,
        t = (0, e2.kX)();
    return (0, a.jsx)(I.m, {
        asContainer: !0,
        text: er.intl.string(er.t["lMR96+"]),
        children: (0, a.jsxs)(K.D, {
            "aria-label": `${er.intl.string(er.t["lMR96+"])}, ${t}`,
            className: e7.b,
            onClick: () => {
                (e6.default.track(ek.HAw.NOTIFICATION_CENTER_ACTION, {
                    action_type: e3.e1.FRIEND_REQUESTS_BUTTON_CLICK,
                }),
                    e1.A.transitionToSection(ek.m3P.PENDING, { explicit: !0 }),
                    n());
            },
            children: [
                (0, a.jsx)(e0.FriendsIcon, { size: "xs", color: "currentColor" }),
                t > 0 && (0, a.jsx)(B.hV, { count: t, color: E.A.colors.BACKGROUND_MOD_STRONG.css, className: e7.D }),
            ],
        }),
    });
}
var e5 = t(165862),
    e4 = t(477782),
    e9 = t(265872),
    ne = t(783977),
    nn = t(378939),
    nt = t(309010),
    ns = t(849171);
function nl(e) {
    let { closePopout: n, onSelect: t } = e,
        s = (0, j.bG)([en.A, nt.Ay], () => en.A.getChannel(nt.Ay.getChannelId())),
        {
            everyoneFilter: l,
            roleFilter: i,
            guildFilter: r,
        } = (0, j.cf)([ns.Ay], () => {
            let { everyoneFilter: e, roleFilter: n, guildFilter: t } = ns.Ay;
            return { everyoneFilter: e, roleFilter: n, guildFilter: t };
        });
    return (0, a.jsxs)(e5.W, {
        "data-menu-migrated-auto": !0,
        navId: "mentions-filter",
        "aria-label": er.intl.string(er.t.pEasFX),
        onClose: n,
        onSelect: t,
        children: [
            (0, a.jsx)(e4.sL, {
                id: "Everyone",
                label: er.intl.string(er.t.cdyUsV),
                action: function () {
                    nn.A.setGuildFilter({ everyoneFilter: !l });
                },
                checked: l,
            }),
            (0, a.jsx)(e4.sL, {
                id: "Roles",
                label: er.intl.string(er.t.lZejCq),
                action: function () {
                    nn.A.setGuildFilter({ roleFilter: !i });
                },
                checked: i,
            }),
            null == s || s.isPrivate()
                ? null
                : (0, a.jsx)(e4.sL, {
                      id: "All Servers",
                      label: er.intl.string(er.t.GWMA6s),
                      action: function () {
                          nn.A.setGuildFilter({
                              guildFilter: r === ek.KE7.THIS_SERVER ? ek.KE7.ALL_SERVERS : ek.KE7.THIS_SERVER,
                          });
                      },
                      checked: r === ek.KE7.ALL_SERVERS,
                  }),
        ],
    });
}
function na() {
    let e = i.useRef(null);
    return (0, a.jsx)(e9.Y, {
        targetElementRef: e,
        align: "right",
        animation: e9.Y.Animation.NONE,
        position: "bottom",
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, a.jsx)(nl, { closePopout: n });
        },
        children: (n) => {
            let { onClick: t } = n;
            return (0, a.jsx)(I.m, {
                text: er.intl.string(er.t.pEasFX),
                targetElementRef: e,
                children: (0, a.jsx)(b.K, {
                    size: "sm",
                    variant: "secondary",
                    "aria-label": er.intl.string(er.t.pEasFX),
                    icon: ne.FiltersHorizontalIcon,
                    onClick: t,
                }),
            });
        },
    });
}
var ni = t(481613),
    nr = t.n(ni),
    nd = t(621466),
    no = t(192308),
    nc = t(73153),
    nu = t(964486),
    nh = t(775602),
    nm = t(203982),
    ng = t(723702),
    nA = t(303727),
    nx = t(435842);
function nf(e) {
    let { Icon: n, header: t, tip: s, disableStars: l } = e;
    return (0, a.jsxs)("div", {
        className: nx.kL,
        children: [
            (0, a.jsxs)("div", {
                className: nx.zc,
                children: [
                    (0, a.jsx)(n, { color: "currentColor", size: "custom", className: nx.Kk, width: 36, height: 36 }),
                    l ? null : (0, a.jsx)(nA.A, { className: nx.uf }),
                ],
            }),
            (0, a.jsx)(S.D, { className: nx.wx, variant: "heading-xl/semibold", children: t }),
            (0, a.jsxs)(p.E, {
                color: "text-default",
                variant: "body-xs/normal",
                children: [
                    l
                        ? null
                        : (0, a.jsxs)(p.E, {
                              tag: "span",
                              className: nx.PP,
                              variant: "body-xs/semibold",
                              color: "text-feedback-positive",
                              children: [er.intl.string(er.t["8tvIiN"]), ":", " "],
                          }),
                    s,
                ],
            }),
        ],
    });
}
var nj = t(862482),
    nI = t(143838),
    np = t(640238);
function ny(e) {
    let { onClick: n } = e,
        [t, s] = i.useState(!1);
    function l() {
        (n(),
            e6.default.track(ek.HAw.INBOX_CHANNEL_ACKED, {
                marked_all_channels_as_read: !0,
                num_unread_channels_remaining: 0,
            }));
    }
    return (0, a.jsxs)(a.Fragment, {
        children: [
            t ? (0, a.jsx)(nv, { confirm: l, cancel: () => s(!1) }) : null,
            (0, a.jsx)(I.m, {
                text: er.intl.string(er.t["8k+6QY"]),
                children: (0, a.jsx)(b.K, {
                    variant: "secondary",
                    "aria-label": er.intl.string(er.t["8k+6QY"]),
                    size: "sm",
                    icon: nI.DoubleCheckmarkIcon,
                    onClick: function (e) {
                        e.shiftKey ? l() : s(!0);
                    },
                }),
            }),
        ],
    });
}
function nv(e) {
    let { cancel: n, confirm: t } = e;
    return (0, a.jsx)(np.M, {
        dismissable: !0,
        header: er.intl.string(er.t.h4bVZ2),
        confirmText: er.intl.string(er.t.e6RscS),
        cancelText: er.intl.string(er.t["ETE/oC"]),
        confirmButtonColor: nj.$n.Colors.BRAND,
        onCancel: n,
        onConfirm: t,
        children: (0, a.jsx)(p.E, {
            color: "text-default",
            variant: "body-sm/normal",
            children: er.intl.string(er.t["0MQ0Bf"]),
        }),
    });
}
var nN = t(156150),
    nC = t(717421),
    nE = t(334738),
    nS = t(149468),
    nM = t(976860),
    nb = t(847374),
    nR = t(907847);
function nL(e) {
    let { collapsed: n, onClick: t } = e,
        s = er.intl.string(n ? er.t.dcl9MQ : er.t.iTcuma);
    return (0, a.jsx)(I.m, {
        text: s,
        ariaHidden: !0,
        children: (0, a.jsx)(K.D, {
            className: nR.x6,
            "aria-label": s,
            onClick: t,
            children: (0, a.jsx)(nb.ChevronSmallDownIcon, { className: m()(nR.ai, { [nR.yZ]: n }), size: "xs" }),
        }),
    });
}
var n_ = t(585517);
let nT = { height: 0, opacity: 0, config: { tension: 280, friction: 32, clamp: !0 } },
    nD = { height: "auto", opacity: 1, config: { tension: 280, friction: 32, clamp: !0 } };
function nk(e) {
    let { collapsed: n, children: t } = e,
        s = i.useRef(null),
        [l, r] = (0, nC.z)(() => (n ? nT : nD), "respect-motion-settings", []),
        d = i.useRef(!0);
    return (
        i.useLayoutEffect(() => {
            if (d.current) {
                d.current = !1;
                return;
            }
            let e = s.current?.offsetHeight;
            null != e &&
                (n
                    ? r({
                          from: { height: e, opacity: 1 },
                          to: { height: 0, opacity: 0 },
                          immediate: nh.Ay.useReducedMotion,
                      })
                    : r({
                          from: { height: 0, opacity: 0 },
                          to: { height: e, opacity: 1 },
                          immediate: nh.Ay.useReducedMotion,
                          onRest: (e) => {
                              e.finished && r({ height: "auto", immediate: !0 });
                          },
                      }));
        }, [n, r]),
        (0, a.jsx)(nN.animated.div, {
            className: n_.r,
            style: l,
            children: (0, a.jsx)("div", { ref: s, inert: !!n || void 0, children: t }),
        })
    );
}
var nO = t(311283),
    nG = t(933832);
function nF(e) {
    let { channel: n, markChannelRead: t, markGuildRead: s, getNumUnreadChannels: l } = e,
        i = (0, nO.A)() && null != n.guildId;
    return (0, a.jsx)(I.m, {
        text: i ? er.intl.string(er.t["5lLMhM"]) : er.intl.string(er.t.e6RscS),
        ariaHidden: !0,
        children: (0, a.jsx)(b.K, {
            variant: "secondary",
            "aria-label": i ? er.intl.string(er.t["5lLMhM"]) : er.intl.string(er.t.e6RscS),
            size: "sm",
            icon: i ? nI.DoubleCheckmarkIcon : nG.CheckmarkLargeIcon,
            onClick: function () {
                (i && null != n.guildId ? s(n.guildId) : t(n),
                    (0, nS.zV)(ek.HAw.INBOX_CHANNEL_ACKED, {
                        channel_id: n.channelId,
                        guild_id: n.guildId,
                        marked_all_channels_as_read: !1,
                        num_unread_channels_remaining: l() - 1,
                    }));
            },
        }),
    });
}
var nw = t(782603),
    nP = t(461678),
    nK = t(914703);
function nU(e) {
    let { channel: n } = e,
        t = i.useRef(null);
    return (0, a.jsx)(e9.Y, {
        targetElementRef: t,
        align: "right",
        animation: e9.Y.Animation.NONE,
        position: "bottom",
        renderPopout: (e) =>
            n.isThread()
                ? (0, a.jsx)(nK.A, {
                      ...e,
                      channel: n,
                      navId: "recents-thread-notifications",
                      label: er.intl.string(er.t.ljs3Oe),
                  })
                : (0, a.jsx)(nP.A, {
                      ...e,
                      channel: n,
                      navId: "recents-notifications",
                      label: er.intl.string(er.t.ljs3Oe),
                      location: { section: ek.JJy.INBOX },
                      includeGuildMute: !0,
                  }),
        children: (e) => {
            let { onClick: n } = e;
            return (0, a.jsx)(I.m, {
                text: er.intl.string(er.t.h850Ss),
                targetElementRef: t,
                children: (0, a.jsx)(b.K, {
                    "aria-label": er.intl.string(er.t.h850Ss),
                    icon: nw.BellIcon,
                    variant: "secondary",
                    size: "sm",
                    onClick: n,
                }),
            });
        },
    });
}
var nH = t(435558),
    nz = t.n(nH),
    nB = t(173404),
    nX = t(218152),
    nV = t(970278),
    nJ = t(747926),
    nY = t(661191),
    nZ = t(37411),
    nW = t(278489);
function n$(e) {
    let { channel: n, channelRecord: t, deleteChannel: s } = e,
        l = (0, j.yK)(
            [nV.A, en.A],
            () =>
                nz()(nV.A.getThreadsForParent(t.guild_id, t.id))
                    .values()
                    .filter((e) => {
                        let { id: t } = e;
                        return nY.default.compare(t, n.oldestReadMessageId) > 0;
                    })
                    .map((e) => {
                        let { id: n } = e;
                        return en.A.getChannel(n);
                    })
                    .filter(eN.Vq)
                    .sort((e, n) => nY.default.compare(e.id, n.id))
                    .value(),
            [n.oldestReadMessageId, t.guild_id, t.id],
        ),
        r = i.useCallback((e, n) => {
            (0, nJ.JA)(e, n, nZ.H9.INBOX);
        }, []);
    return (
        i.useEffect(() => {
            null == t ||
                !n.isFullyLoaded ||
                n.hasError ||
                n.collapsed ||
                0 !== l.length ||
                ((0, nE.I_)(
                    n.channelId,
                    {
                        section: ek.JJy.INBOX,
                        object: ek.ZSU.ACK_INBOX_FORUM_NO_POSTS,
                        objectType: ek.btD.ACK_AUTOMATIC,
                    },
                    !0,
                ),
                s(n.channelId));
        }),
        (0, a.jsx)("div", {
            className: nW.k,
            children: l.map((e) =>
                (0, a.jsx)(
                    nX.Cp,
                    { channel: t, children: (0, a.jsx)(nB.Ay, { className: nW.u, threadId: e.id, goToThread: r }) },
                    e.id,
                ),
            ),
        })
    );
}
var nq = t(536637),
    nQ = t.n(nq),
    n0 = t(123292),
    n1 = t(857069),
    n3 = t(202501),
    n2 = t(33358),
    n6 = t(384231),
    n7 = t(207133),
    n8 = t(704413),
    n5 = t(9842),
    n4 = t(994500),
    n9 = t(320889),
    te = t(143413),
    tn = t(763754),
    tt = t(467073),
    ts = t(491182),
    tl = t(860227),
    ta = t(661479),
    ti = t(21299),
    tr = t(754459),
    td = t(538355),
    to = t(824556),
    tc = t(699352),
    tu = t(715628),
    th = t(752636),
    tm = t(842787),
    tg = t(268719),
    tA = t(234957),
    tx = t(888675),
    tf = t(381941),
    tj = t(845806),
    tI = t(13673);
let tp = i.memo(function e(n) {
    let t,
        {
            channel: s,
            message: l,
            compact: i = !1,
            className: r,
            onContextMenu: d,
            onClick: o,
            disableInteraction: c = !1,
            hasThread: u,
        } = n,
        h = ek.sl8.has(l.type) ? l.messageReference : void 0,
        g = (0, j.bG)([n5.A], () => n5.A.getMessageByReference(h)),
        A = (0, j.bG)([en.A], () =>
            l.type === ek.lAJ.THREAD_STARTER_MESSAGE && g.state === n5.a.LOADED
                ? en.A.getChannel(g.message.channel_id)
                : null,
        ),
        x = ej.X6.useSetting(),
        f = ej.hD.useSetting(),
        I = ej.rs.useSetting(),
        p = ej.kt.useSetting(),
        y = (0, n6.S)((l.editedTimestamp ?? l.timestamp).valueOf()),
        v = (0, n7.A)(s?.id),
        { disableReactionCreates: N } = (0, tt.A)(s),
        { setPopout: C } = (0, tr.A)(l.id, tf.Fd),
        E = (0, ti.VL)(l, s, C, v),
        {
            content: S,
            hasSpoilerEmbeds: M,
            hasBailedAst: b,
        } = (0, td.A)(l, {
            hideSimpleEmbedContent: f && I,
            allowList: y,
            allowHeading: y,
            allowLinks: !0,
            previewLinkTarget: !0,
        }),
        R = (0, tn.Ay)(l),
        L = (0, j.bG)(
            [en.A],
            () => l.hasFlag(ek.pr7.HAS_THREAD) && en.A.getChannel(nY.default.castMessageIdAsChannelId(l.id)),
        ),
        _ = l.type === ek.lAJ.THREAD_STARTER_MESSAGE && g.state === n5.a.LOADED && null != A,
        T = !_ && void 0 === t,
        D = (0, to.A)({ message: l, channel: s, announcementEnabled: T }),
        k = (0, n2.P)(l),
        O = (0, n9._f)(l.id, l.channel_id),
        G = (0, n8.A)(l),
        F = (0, tl.fF)(l);
    return _
        ? (0, a.jsx)(e, { ...n, message: g.message, channel: A, hasThread: !1 })
        : (n4.A.isBlockedForMessage(l) ? (t = er.t["+FcYM/"]) : n4.A.isIgnoredForMessage(l) && (t = er.t["VFWjc+"]),
            void 0 !== t)
          ? (0, a.jsx)(ty, { className: r, compact: i, count: 1, collapsedReason: t })
          : (0, a.jsx)(ts.A, {
                compact: i,
                className: m()(r, { [tI.M1]: (0, eL.ec)(l), [tI.XN]: c, [tI._A]: n.isGroupStart }),
                childrenRepliedMessage: (0, tA.A)(l, s, h, g, i),
                childrenHeader: (0, th.A)({ ...n, author: R, guildId: s.guild_id }),
                childrenAccessories: (0, a.jsx)(ta.iV, {
                    renderAccessories: tc.A,
                    channel: s,
                    message: l,
                    hasSpoilerEmbeds: M,
                    hasBailedAst: b,
                    compact: i,
                    canSuppressEmbeds: !1,
                    canDeleteAttachments: !1,
                    disableReactionReads: !1,
                    disableReactionCreates: N,
                    disableComponentInteractivity: !0,
                    disableReactionUpdates: s.isSystemDM(),
                    renderThreadAccessory: u,
                    inlineAttachmentMedia: x,
                    inlineEmbedMedia: f,
                    renderEmbeds: I,
                    gifAutoPlay: p,
                    poll: G,
                    showListsAndHeaders: y,
                    showMaskedLinks: y,
                    shouldHideMediaOptions: v,
                    enabledContentHarmTypeFlags: k,
                    ctaButtonType: O,
                    onMediaItemContextMenu: E,
                }),
                childrenExecutedCommand: (0, tg.A)(l, s, i),
                childrenMessageContent: (0, tu.A)(n, S),
                childrenSystemMessage: (0, tm.A)(n),
                onContextMenu: d,
                onClick: o,
                hasThread: !1 !== u && null != L && l.hasFlag(ek.pr7.HAS_THREAD),
                hasReply: l.type === ek.lAJ.REPLY,
                isSystemMessage: (0, te.A)(l),
                messageRef: D,
                author: R,
                "aria-labelledby": F,
                "aria-roledescription": er.intl.string(er.t.BAB0yK),
            });
});
function ty(e) {
    let { className: n, count: t, compact: s, collapsedReason: l } = e;
    return (0, a.jsx)(ts.A, {
        className: n,
        compact: s,
        role: "group",
        childrenMessageContent: (0, a.jsx)(tx.A, {
            compact: s,
            className: tj.L9,
            iconNode: (0, a.jsx)(R.XSmallIcon, { size: "md", color: "currentColor", className: tj.Q6 }),
            children: (0, a.jsx)("div", { className: tj.Fo, children: er.intl.format(l, { count: t }) }),
        }),
    });
}
var tv = t(5377),
    tN = t(222831);
function tC(e) {
    let { className: n, onJump: t } = e,
        [s, l] = i.useState(!1);
    return (0, a.jsx)(K.D, {
        className: m()(tN.n, n),
        onClick: function (e) {
            (l(!0), t(e));
        },
        children: s
            ? (0, a.jsx)(y.y, { type: y.y.Type.PULSING_ELLIPSIS })
            : (0, a.jsx)(p.E, { variant: "body-xs/medium", className: tN.Q, children: er.intl.string(er.t.k5WiPf) }),
    });
}
var tE = t(143236),
    tS = t(323073),
    tM = t(626584),
    tb = t(181079),
    tR = t(567035),
    tL = t(679164),
    t_ = t(439147),
    tT = t(455234),
    tD = t(862544),
    tk = t(863005),
    tO = t(152007),
    tG = t(607508),
    tF = t(594061),
    tw = t(617617),
    tP = t(95701),
    tK = t(808728),
    tU = t(596344),
    tH = t(711014),
    tz = t(543465),
    tB = t(790782),
    tX =
        (((s = {})[(s.Favorite = 0)] = "Favorite"),
        (s[(s.PrivateChannel = 1)] = "PrivateChannel"),
        (s[(s.HighImportanceMentioned = 2)] = "HighImportanceMentioned"),
        (s[(s.LowImportanceMentioned = 3)] = "LowImportanceMentioned"),
        (s[(s.AllMessagesNotifications = 4)] = "AllMessagesNotifications"),
        (s[(s.GuildChannel = 5)] = "GuildChannel"),
        (s[(s.OldChannel = 6)] = "OldChannel"),
        (s[(s.NoNotifications = 7)] = "NoNotifications"),
        (s[(s.ReallyOldChannel = 8)] = "ReallyOldChannel"),
        s),
    tV = (((l = {}).Loading = "loading"), (l.Loaded = "loaded"), (l.Done = "done"), l);
let tJ = new tM.A("UnreadsLoader"),
    tY = "1539033557786173450";
class tZ extends tE.EventEmitter {
    state;
    scrollerRef;
    undoStack = [];
    undoInFlight = !1;
    constructor(e, n) {
        (super(), (this.state = e), (this.scrollerRef = n));
        for (let n = 0; n < e.channels.length; n++) e.channels[n].order = n;
    }
    maybeLoadMore = () => {
        let e = this.scrollerRef.current?.getScrollerState();
        null == e || (e.scrollHeight - e.scrollTop - e.offsetHeight < 2e3 && this.loadMore());
    };
    loadMore() {
        let { loadState: e, channels: n } = this.state;
        if ("loaded" !== e) return;
        let t = !1,
            s = n.map((e) => {
                if (e.isFullyLoaded || e.deleted || t) return e;
                if (e.collapsed)
                    if (!e.hasLoadedAnything) return { ...e, hasLoadedAnything: !0 };
                    else return e;
                return (
                    (e = this.populateInitialStateFromStore(e)).isFullyLoaded ||
                        (A()("nsfw" !== e.type, "this channel should already be loaded"),
                        "messages" === e.type && this.loadChannelMessages(e) && (t = !0)),
                    e
                );
            });
        (!t || s.some((e, t) => e !== n[t])) &&
            this.setState({ channels: s, loadState: t ? this.state.loadState : "done" });
    }
    populateInitialStateFromStore(e) {
        switch (e.type) {
            case "messages": {
                let n = tW(e, !1);
                if (n.messages.some(tL.$r)) return (k.A.clearChannel(e.channelId), { ...e, messages: [] });
                return n;
            }
            case "nsfw":
            case "guild-events":
                return { ...e, isFullyLoaded: !0, hasLoadedAnything: !0 };
            case "forum": {
                let n = nV.A.hasLoaded(e.guildId);
                return { ...e, isFullyLoaded: n, hasLoadedAnything: !0 };
            }
            default:
                return (0, eN.xb)(e);
        }
    }
    reloadMessages = () => {
        this.setState({
            channels: this.state.channels.map((e) =>
                "messages" === e.type && e.hasLoadedAnything ? tW(e, !1, !0) : e,
            ),
        });
    };
    getNumUnreadChannels = () => this.state.channels.length;
    markChannelRead = (e) => {
        let { channelId: n, newestUnreadMessageId: t } = e,
            s = el.Ay.getMentionCount(n),
            l = el.Ay.getIsMentionLowImportance(n);
        "guild-events" === e.type
            ? nE.hK(e.guildId, tB.P.GUILD_EVENT, t)
            : nE.I_(
                  n,
                  {
                      section: ek.JJy.INBOX,
                      object: ek.ZSU.ACK_INBOX_NEWEST_UNREAD_MESSAGE,
                      objectType: ek.btD.ACK_AUTOMATIC,
                  },
                  !0,
                  void 0,
                  t,
              );
        let a = this.state.channels.find((e) => e.channelId === n);
        (null != a && this.undoStack.push({ channel: a, mentionCount: s, lowImportance: l }),
        1 === this.state.channels.length)
            ? this.deleteChannel(n)
            : (this.setState({ channels: this.updateChannel(n, (e) => ({ ...e, deleted: !0 })) }),
              nh.Ay.useReducedMotion && this.deleteChannel(n),
              this.maybeLoadMore());
    };
    undoMarkChannelRead = async () => {
        let e;
        if (this.undoInFlight || 0 === this.undoStack.length) return;
        let n = this.undoStack.pop();
        if (null == n) return;
        let { channel: t } = n,
            s = n.mentionCount + el.Ay.getMentionCount(t.channelId),
            l = !1;
        if ("guild-events" === t.type) nE.hK(t.guildId, tB.P.GUILD_EVENT, t.oldestReadMessageId);
        else if (!(s > 0) || n.lowImportance || el.Ay.getIsMentionLowImportance(t.channelId))
            ((l = n.lowImportance || el.Ay.getIsMentionLowImportance(t.channelId)),
                nE.I_(
                    t.channelId,
                    { section: ek.JJy.INBOX, object: ek.ZSU.UNDO_MARK_AS_READ, objectType: ek.btD.ACK_MANUAL },
                    !0,
                    void 0,
                    t.oldestReadMessageId,
                ));
        else {
            let n = t.oldestReadMessageId;
            ((null == n || "0" === String(n)) &&
                (n = nY.default.atPreviousMillisecond(t.oldestUnreadMessageId ?? t.channelId)),
                (e = (0, t_.Q)(t.channelId, n, s)));
        }
        if (null != e) {
            this.undoInFlight = !0;
            try {
                await e;
            } catch (e) {
                tJ.error("Failed to restore unread state", e);
                return;
            } finally {
                this.undoInFlight = !1;
            }
        }
        let a = t;
        null != e
            ? (a = { ...t, mentionCount: s, showLiveMentionCount: !1 })
            : l && (a = { ...t, showLiveMentionCount: !0 });
        let i = this.state.channels.findIndex((e) => e.order > t.order),
            r = [...this.state.channels];
        (i < 0 ? r.push(a) : r.splice(i, 0, a),
            this.setState({ scrollToChannelIndex: i, channels: r }),
            null != e &&
                (0, tD.default)(t.channelId, {
                    section: ek.JJy.INBOX,
                    object: ek.ZSU.UNDO_MARK_AS_READ,
                    objectType: ek.btD.ACK_MANUAL,
                }));
    };
    markGuildRead = (e) => {
        ((0, tR.A)([e], ek.JJy.INBOX),
            this.setState({ channels: this.state.channels.filter((n) => n.guildId !== e) }),
            this.maybeLoadMore());
    };
    deleteChannel = (e) => {
        (this.setState({
            scrollToChannelIndex: nz().findIndex(this.state.channels, (n) => n.channelId === e),
            channels: this.state.channels.filter((n) => n.channelId !== e),
        }),
            this.maybeLoadMore());
    };
    markAllRead = () => {
        (nE.Uq(
            this.state.channels.map((e) => ({
                channelId: e.channelId,
                messageId: e.newestUnreadMessageId,
                readStateType: "guild-events" === e.type ? tB.P.GUILD_EVENT : tB.P.CHANNEL,
            })),
        ),
            this.setState({ channels: [] }));
    };
    toggle = (e) => {
        let { channelId: n, guildId: t } = e,
            { channels: s, collapsedChannels: l, loadState: a } = this.state,
            i = nz().findIndex(s, (e) => e.channelId === n),
            r = s[i],
            d = !r.collapsed;
        ((l[n] = d),
            (0, tF.ji)(
                t,
                "guild-events" === r.type ? tY : n,
                (e) => {
                    e.collapsedInInbox = d;
                },
                tF.Sb.FREQUENT_USER_ACTION,
            ),
            this.setState({
                scrollToChannelIndex: i,
                collapsedChannels: l,
                loadState: "done" !== a || d || r.isFullyLoaded ? a : "loaded",
                channels: this.updateChannel(n, (e) => ({ ...e, collapsed: d })),
            }),
            r.collapsed ? r.isFullyLoaded || this.loadMore() : this.maybeLoadMore());
    };
    clearScrollToChannelIndex() {
        this.setState({ scrollToChannelIndex: null });
    }
    removeChannelsHiddenBySettings = () => {
        let e = this.state.channels.filter(
            (e) =>
                !(function (e) {
                    if ("guild-events" === e.type) return tq(e.guildId);
                    if (tz.Ay.isGuildOrCategoryOrChannelMuted(e.guildId, e.channelId)) return !0;
                    let n = en.A.getChannel(e.channelId);
                    return (
                        null != n &&
                        (n.isThread()
                            ? tO.A.isMuted(n.id) || !tO.A.hasJoined(n.id)
                            : 0 === e.mentionCount && tz.Ay.resolveUnreadSetting(n) !== tB.e.ALL_MESSAGES)
                    );
                })(e),
        );
        e.length !== this.state.channels.length && this.setState({ channels: e });
    };
    handleActiveThreadsStoreChange = () => {
        let e = this.state.channels.map((e) => {
            if ("forum" !== e.type) return e;
            {
                if (!e.hasLoadedAnything) return e;
                let n = nV.A.hasLoaded(e.guildId);
                return { ...e, isFullyLoaded: n, hasLoadedAnything: !0 };
            }
        });
        this.setState({ channels: e });
    };
    loadChannelMessages(e) {
        k.A.clearChannel(e.channelId);
        let n = k.A.fetchMessages({
            channelId: e.channelId,
            limit: 30,
            jump: { messageId: e.oldestReadMessageId, flash: !0 },
        });
        return (
            null != n &&
            !1 !== n &&
            (this.setState({ loadState: "loading" }),
            n.then(
                (n) => {
                    this.setState({
                        loadState: "loaded",
                        channels: this.updateChannel(e.channelId, (e) => {
                            A()("messages" === e.type, "channel cannot change type");
                            let t = tW(e, !0);
                            return (
                                (0 === t.messages.length || t.messages.length === e.messages.length) &&
                                    (t = { ...t, hasLoadedAnything: !0, isFullyLoaded: !0, hasError: !n }),
                                t
                            );
                        }),
                    });
                },
                () => {
                    this.setState({
                        loadState: "loaded",
                        channels: this.updateChannel(
                            e.channelId,
                            (e) => (
                                A()("messages" === e.type, "channel cannot change type"),
                                {
                                    ...tW(e, !0),
                                    isFullyLoaded: !0,
                                    hasError: !0,
                                    hasLoadedAnything: !0,
                                    newestUnreadMessageId: e.messages[e.messages.length - 1]?.id,
                                }
                            ),
                        ),
                    });
                },
            ),
            !0)
        );
    }
    updateChannel(e, n) {
        return this.state.channels.map((t) => (t.channelId === e ? n(t) : t));
    }
    setState(e) {
        for (let n in e)
            if (e[n] !== this.state[n]) {
                ((this.state = { ...this.state, ...e }), this.emit("change", this.state));
                return;
            }
    }
}
function tW(e, n) {
    let t = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        s = tU.A.getMessages(e.channelId),
        l = s
            .toArray()
            .filter(
                (n) =>
                    nY.default.compare(n.id, e.oldestReadMessageId) > 0 &&
                    0 >= nY.default.compare(n.id, e.newestUnreadMessageId),
            );
    if (l.length === e.messages.length && l.every((n, t) => e.messages[t] === n) && t) return e;
    let a = null != s.getAfter(e.oldestReadMessageId) || l[0]?.id === e.oldestUnreadMessageId,
        i = l[l.length - 1],
        r = nY.default.compare(i?.id, e.newestUnreadMessageId) >= 0 || l.length >= 25;
    return {
        ...e,
        messages: l,
        hasLoadedAnything: e.hasLoadedAnything || a || n,
        hasLoadedFirst: e.hasLoadedFirst || a || n,
        isFullyLoaded: e.isFullyLoaded || (a && r) || (n && !s.hasMoreAfter),
    };
}
function t$() {
    var e;
    let n,
        t = (function () {
            let e = {},
                n = tw.A.settings.guilds?.guilds ?? {};
            for (let t in n)
                for (let s in n[t].channels) {
                    if (s === tY) {
                        e[nY.default.cast(t)] = n[t].channels[s].collapsedInInbox;
                        continue;
                    }
                    let l = en.A.getChannel(s);
                    (s in e && l?.guild_id !== t) || (e[s] = n[t].channels[s].collapsedInInbox);
                }
            return e;
        })(),
        s =
            ((e = t),
            (n = []),
            en.A.getSortedPrivateChannels().forEach((t) => tQ(e, n, null, t.id)),
            tH.Ay.getFlattenedGuildIds().forEach((t) => {
                if (null == t) return;
                let s = tK.A.getSelectableChannelIds(t),
                    l = tk.A.getActiveJoinedUnreadThreadsForGuild(t);
                (s.forEach((s) => {
                    tQ(e, n, t, s);
                    let a = l[s] ?? {};
                    for (let s in a) tQ(e, n, t, s);
                }),
                    (function (e, n, t) {
                        if (tq(t) || !el.Ay.hasUnreadOrMentions(t, tB.P.GUILD_EVENT)) return;
                        let s = el.Ay.lastMessageId(t, tB.P.GUILD_EVENT);
                        if (null == s) return;
                        let l = nY.default.cast(t),
                            a = el.Ay.ackMessageId(t, tB.P.GUILD_EVENT);
                        if (null == a) {
                            let e = et.A.getGuild(t);
                            if (e?.joinedAt == null) return;
                            a = nY.default.fromTimestamp(e.joinedAt.getTime());
                        }
                        nY.default.compare(a, s) >= 0 ||
                            n.push({
                                type: "guild-events",
                                guildId: t,
                                channelId: l,
                                oldestReadMessageId: a,
                                oldestUnreadMessageId: null,
                                newestUnreadMessageId: s,
                                collapsed: !0 === e[l],
                                hasLoadedAnything: !1,
                                hasLoadedFirst: !1,
                                isFullyLoaded: !1,
                                hasError: !1,
                                hasMentionsOrUnreads: !0,
                                mentionCount: el.Ay.getMentionCount(t, tB.P.GUILD_EVENT),
                                sortOrder: 5,
                                order: 0,
                            });
                    })(e, n, t));
            }),
            nz().sortBy(n, (e) => e.sortOrder)),
        l = nz()
            .uniq(s.map((e) => e.guildId))
            .filter(eN.Vq);
    return (
        nc.h.dispatch({ type: "INBOX_OPEN", guildIds: l }),
        { collapsedChannels: t, loadState: "loaded", channels: s, scrollToChannelIndex: null }
    );
}
function tq(e) {
    return tz.Ay.isMuted(e) || tz.Ay.isMuteScheduledEventsEnabled(e);
}
function tQ(e, n, t, s) {
    if (null == s) return;
    let l = en.A.getChannel(s);
    if (null == l || (!tP.Le.has(l.type) && tz.Ay.isGuildOrCategoryOrChannelMuted(t, l.id))) return;
    if (l.isPrivate()) {
        if (0 === el.Ay.getMentionCount(s)) return;
    } else if (!(0, tT.Y)(l) && 0 === el.Ay.getMentionCount(s)) return;
    if (!l.isPrivate() && !eI.A.can(ek.xBc.READ_MESSAGE_HISTORY, l)) return;
    let a = el.Ay.ackMessageId(s);
    if (null == a) {
        let e = et.A.getGuild(l.guild_id);
        if (null == e || null == e.joinedAt) return;
        a = nY.default.fromTimestamp(e.joinedAt.getTime());
    }
    let i = el.Ay.getOldestUnreadMessageId(s),
        r = el.Ay.lastMessageId(s),
        d = el.Ay.getMentionCount(s),
        o = d > 0 || l.isPrivate();
    if (null == r || nY.default.compare(a, r) >= 0) return;
    let c = {
        guildId: t,
        channelId: s,
        oldestReadMessageId: a,
        oldestUnreadMessageId: i,
        newestUnreadMessageId: r,
        collapsed: !0 === e[s],
        hasLoadedAnything: !1,
        hasLoadedFirst: !1,
        isFullyLoaded: !1,
        hasError: !1,
        hasMentionsOrUnreads: o,
        mentionCount: d,
        sortOrder: (function (e, n, t) {
            let s = en.A.getChannel(n);
            if (tb.A.isFavorite(n)) return 0;
            if (s.isPrivate()) return 1;
            if (el.Ay.getMentionCount(n) > 0) return el.Ay.getIsMentionLowImportance(n) ? 3 : 2;
            if (null != t) {
                let e = nY.default.extractTimestamp(t);
                if (Date.now() - e > t1) return 8;
                if (Date.now() - e > t0) return 6;
            }
            if (s.isThread()) {
                let e = (0, tG.l)(s);
                return e === nZ.CP.ALL_MESSAGES ? 4 : e === nZ.CP.NO_MESSAGES ? 7 : 5;
            }
            {
                let t = tz.Ay.getChannelMessageNotifications(e, n),
                    s = t === ek.orn.NULL ? tz.Ay.getMessageNotifications(e) : t;
                return s === ek.orn.ALL_MESSAGES ? 4 : s === ek.orn.NO_MESSAGES ? 7 : 5;
            }
        })(t, s, r),
        order: 0,
    };
    (0, tS.qR)(l)
        ? n.push({ ...c, type: "nsfw" })
        : l.isForumLikeChannel()
          ? n.push({ ...c, type: "forum" })
          : n.push({ ...c, type: "messages", messages: [] });
}
let t0 = 2 * ep.A.Millis.DAY,
    t1 = 10 * ep.A.Millis.DAY;
var t3 = t(743373);
let t2 = { left: 4, right: -12 },
    t6 = [ek.lAJ.THREAD_CREATED];
function t7(e) {
    let { channel: n, message: t, compact: s, isGroupStart: l, gotoChannel: r } = e,
        d = (0, f.rm)(t.id ?? ""),
        o = i.useCallback(
            (e) => {
                if (("Enter" === e.key || " " === e.key) && e.target === e.currentTarget) {
                    (e.preventDefault(), r(e, t.id));
                    return;
                }
                "ArrowLeft" === e.key && document.querySelector(`[data-recents-channel="${n.id}"]`)?.focus();
            },
            [n.id, r, t.id],
        ),
        c = t6.includes(t.type);
    return (0, a.jsx)(P.vN, {
        offset: t2,
        children: (0, a.jsxs)("div", {
            className: t3.zC,
            onKeyDown: o,
            ...d,
            children: [
                !c && (0, a.jsx)(tC, { className: t3.nn, onJump: (e) => r(e, t.id) }),
                (0, a.jsx)(tp, {
                    id: t.id,
                    message: t,
                    channel: n,
                    className: t3.iU,
                    compact: s,
                    animateAvatar: !1,
                    isGroupStart: l,
                }),
            ],
        }),
    });
}
function t8(e) {
    let { channel: n, channelRecord: t, gotoChannel: s } = e,
        l = ej.hH.useSetting(),
        i = 0 === n.messages.length || nQ()(n.messages[0].timestamp).isSame(nQ()(), "day"),
        r = [],
        d = null,
        o = null,
        c = n.messages.slice(0, 25);
    c.forEach((e) => {
        if (!i && (null == d || !d.isSame(e.timestamp, "day"))) {
            let n = (0, tv.i$)(e.timestamp, "LL");
            (r.push((0, a.jsx)(n3.A, { className: t3.yF, children: n }, n)), (d = nQ()(e.timestamp)));
        }
        let n = null == o || (0, n1.A)(t, o, e);
        ((o = e),
            r.push((0, a.jsx)(t7, { channel: t, message: e, compact: l, isGroupStart: n, gotoChannel: s }, e.id)));
    });
    let u = c[c.length - 1];
    return (
        null != u &&
            0 > nY.default.compare(u.id, n.newestUnreadMessageId) &&
            r.push(
                (0, a.jsx)(
                    "div",
                    {
                        className: t3.Gr,
                        children: (0, a.jsx)(n0.Q, {
                            variant: "primary",
                            text: `${er.intl.string(er.t["9OB9hq"])} \u203A`,
                            onClick: (e) => s(e, u.id),
                        }),
                    },
                    "view-all",
                ),
            ),
        0 === r.length && (r = [(0, a.jsx)(y.y, {}, "spinner")]),
        (0, a.jsx)("div", { className: t3.DZ, children: r })
    );
}
var t5 = t(81466),
    t4 = t(508654),
    t9 = t(327241);
let se = { top: 8, bottom: 8, left: -4, right: -4 };
function sn(e) {
    let {
            guild: n,
            name: t,
            Icon: s,
            children: l,
            onClick: i,
            collapsed: r = !1,
            mentionCount: d,
            onToggleCollapse: o,
            itemId: c,
        } = e,
        u = (0, f.rm)(c);
    return (0, a.jsx)("div", {
        className: ed.N1,
        children: (0, a.jsx)(P.vN, {
            offset: se,
            children: (0, a.jsxs)("div", {
                className: m()(ed.ZO, { [ed.yZ]: r }),
                ...u,
                onKeyDown: function (e) {
                    if ((e.key === ei.dh.ENTER || e.key === ei.dh.SPACE) && e.target === e.currentTarget) {
                        (e.preventDefault(), i(e));
                        return;
                    }
                    null != o && ((e.key === ei.dh.ARROW_RIGHT && r) || (e.key === ei.dh.ARROW_LEFT && !r)) && o();
                },
                children: [
                    (0, a.jsx)(K.D, {
                        className: ed.YT,
                        onClick: i,
                        tabIndex: -1,
                        "aria-hidden": !0,
                        children: (0, a.jsx)(Q.Ay, {
                            className: ed.Kk,
                            guild: n,
                            size: Q.Ay.Sizes.SMALL,
                            showTooltip: !0,
                            "aria-hidden": !0,
                        }),
                    }),
                    (0, a.jsx)(U.ChevronSmallRightIcon, { className: ed.ai, size: "xxs" }),
                    (0, a.jsxs)("div", {
                        className: ed.yP,
                        children: [
                            (0, a.jsx)(S.D, {
                                variant: "body-md/semibold",
                                color: "text-default",
                                className: ed.lz,
                                children: (0, a.jsxs)(K.D, {
                                    className: ed.Ru,
                                    onClick: i,
                                    children: [
                                        (0, a.jsx)(s, { className: ed.j1, size: "xxs" }),
                                        (0, a.jsx)("span", { className: ed.je, children: t }),
                                        null != d && d > 0
                                            ? (0, a.jsx)("div", {
                                                  className: ed.qS,
                                                  children: (0, a.jsx)(B.hV, {
                                                      count: d,
                                                      color: E.A.colors.BACKGROUND_FEEDBACK_NOTIFICATION.css,
                                                  }),
                                              })
                                            : null,
                                    ],
                                }),
                            }),
                            (0, a.jsx)(p.E, {
                                color: "text-default",
                                variant: "body-xs/normal",
                                children: (0, a.jsx)(K.D, {
                                    className: m()(ed.je, ed.J5),
                                    onClick: i,
                                    children: n.name,
                                }),
                            }),
                        ],
                    }),
                    l,
                ],
            }),
        }),
    });
}
var st = t(82732);
function ss(e) {
    let { channel: n, deleteChannel: s, toggle: l, onJump: r, getNumUnreadChannels: d } = e,
        { guildId: o } = n,
        u = (0, j.bG)([et.A], () => et.A.getGuild(o), [o]),
        h = (0, t4.Ay)(o),
        m = i.useMemo(
            () =>
                h
                    .filter(
                        (e) =>
                            nY.default.compare(e.id, n.oldestReadMessageId) > 0 &&
                            0 >= nY.default.compare(e.id, n.newestUnreadMessageId),
                    )
                    .sort((e, n) => nY.default.compare(e.id, n.id)),
            [h, n.oldestReadMessageId, n.newestUnreadMessageId],
        );
    if (
        (i.useEffect(() => {
            null == u ||
                n.collapsed ||
                0 !== m.length ||
                ((0, nE.hK)(o, tB.P.GUILD_EVENT, n.newestUnreadMessageId), s(n.channelId));
        }),
        null == u)
    )
        return null;
    function g() {
        (l(n),
            (0, nS.zV)(ek.HAw.INBOX_CHANNEL_COLLAPSED, {
                channel_id: n.channelId,
                guild_id: o,
                num_unread_channels_remaining: d() ?? 0,
                is_now_collapsed: !n.collapsed,
            }));
    }
    return (0, a.jsx)("div", {
        className: eB.aP,
        children: (0, a.jsx)(c.F, {
            component: (0, a.jsxs)(sn, {
                guild: u,
                name: er.intl.string(er.t.tlopTM),
                Icon: t5.CalendarIcon,
                onClick: function (e) {
                    ((0, no.mM)(async () => {
                        let { default: e } = await Promise.all([
                            t.e(694303),
                            t.e(256373),
                            t.e(752695),
                            t.e(853934),
                            t.e(18181),
                        ]).then(t.bind(t, 568036));
                        return (n) => (0, a.jsx)(e, { ...n, guildId: o });
                    }),
                        r(e));
                },
                collapsed: n.collapsed,
                mentionCount: n.mentionCount,
                onToggleCollapse: g,
                itemId: `header-events-${o}`,
                children: [
                    (0, a.jsx)(M.e, { size: "sm", className: ed.GC, children: (0, a.jsx)(nF, { ...e }) }),
                    (0, a.jsx)(nL, { collapsed: n.collapsed, onClick: g }),
                ],
            }),
            children: (0, a.jsx)(nk, {
                collapsed: n.collapsed,
                children: (0, a.jsx)("div", {
                    className: st.k,
                    children: m.map((e) => (0, a.jsx)(t9.A, { className: st.f, guildEvent: e, truncate: !0 }, e.id)),
                }),
            }),
        }),
    });
}
let sl = "Inbox",
    sa = i.memo(function (e) {
        let { channel: n, deleteChannel: t } = e,
            s = i.useRef(null),
            [[l, r], d] = i.useState([0, 0]),
            o = n.deleted && l > 0;
        i.useLayoutEffect(() => {
            if (!n.deleted || 0 !== l || null == s.current) return;
            let e = s.current,
                a = e.offsetHeight;
            if (a <= 0) return void t(n.channelId);
            let i = e.offsetTop,
                r = e.parentElement.scrollTop,
                o = r > i ? a - (r - i) : a;
            d([a, a - o]);
        }, [n.deleted, n.channelId, t, l]);
        let { opacity: c, size: u } = (0, nC.z)(
                {
                    config: { clamp: !0, friction: 18, tension: 200 },
                    opacity: +!o,
                    size: +!o,
                    onRest: () => {
                        t(n.channelId);
                    },
                },
                "animate-always",
            ),
            h = {
                opacity: c,
                height: u.to((e) => {
                    var n, t;
                    return o ? ((n = l), (t = r) + (n - t) * e) : "auto";
                }),
            };
        return (0, a.jsx)(nN.animated.div, {
            ref: s,
            style: h,
            "data-unread-channel-id": n.channelId,
            children: (0, a.jsx)(si, { ...e }),
        });
    }),
    si = i.memo(function (e) {
        let { channel: n, onJump: t, deleteChannel: s, toggle: l } = e,
            r = (0, j.bG)([en.A], () => en.A.getChannel(n.channelId));
        if (
            (i.useEffect(() => {
                null == r ||
                    !n.isFullyLoaded ||
                    n.hasError ||
                    n.collapsed ||
                    "messages" !== n.type ||
                    0 !== n.messages.length ||
                    ((0, nE.I_)(
                        n.channelId,
                        {
                            section: ek.JJy.INBOX,
                            object: ek.ZSU.ACK_INBOX_CHANNEL_NO_MESSAGES,
                            objectType: ek.btD.ACK_AUTOMATIC,
                        },
                        !0,
                    ),
                    s(n.channelId));
            }),
            !n.hasLoadedAnything)
        )
            return null;
        if ("guild-events" === n.type) return (0, a.jsx)(ss, { ...e, channel: n });
        if (null == r) return null;
        function d(e, s) {
            if ("forum" === n.type) (0, ex.n4)(n.channelId, n.guildId, sl, () => t(e));
            else {
                let l = s ?? n.oldestUnreadMessageId;
                (k.A.trackJump(n.channelId, l, sl), (0, nM.pX)(ek.BVt.CHANNEL(n.guildId, n.channelId, l)), t(e));
            }
        }
        function o() {
            (l(n),
                (0, nS.zV)(ek.HAw.INBOX_CHANNEL_COLLAPSED, {
                    channel_id: n.channelId,
                    guild_id: n.guildId,
                    num_unread_channels_remaining: e.getNumUnreadChannels() ?? 0,
                    is_now_collapsed: !n.collapsed,
                }));
        }
        return (0, a.jsx)("div", {
            className: eB.aP,
            children: (0, a.jsx)(c.F, {
                component: (0, a.jsxs)(ec, {
                    channel: r,
                    onClick: d,
                    collapsed: n.collapsed,
                    mentionCount: n.mentionCount,
                    showLiveMentionCount: n.showLiveMentionCount,
                    onToggleCollapse: "nsfw" !== n.type ? o : void 0,
                    itemId: `header-${r.id}`,
                    children: [
                        (0, a.jsxs)(M.e, {
                            size: "sm",
                            className: ed.GC,
                            children: [(0, a.jsx)(nU, { channel: r }), (0, a.jsx)(nF, { ...e })],
                        }),
                        "nsfw" !== n.type
                            ? (0, a.jsx)(nL, { collapsed: n.collapsed, onClick: o })
                            : (0, a.jsx)("div", { className: ed.Pt }),
                    ],
                }),
                children: (0, a.jsx)(nk, {
                    collapsed: n.collapsed,
                    children:
                        "messages" === n.type
                            ? (0, a.jsx)(t8, { channel: n, channelRecord: r, gotoChannel: d })
                            : "forum" === n.type
                              ? (0, a.jsx)(n$, { channel: n, channelRecord: r, deleteChannel: s })
                              : null,
                }),
            }),
        });
    });
var sr = t(171664),
    sd = t(173615);
function so(e) {
    var n, t, s, l, r, d;
    let { onJump: o, showTutorial: c, setSeenTutorial: u, closePopout: h } = e,
        g = i.useRef(null),
        A = (0, O.A)("unreads", g);
    ((0, ex.xN)(g), (0, ex.yW)("Inbox"));
    let [x, I] = (function (e) {
            let [n, t] = i.useState(() => new tZ(t$(), e)),
                [s, l] = i.useState(!1),
                a = i.useRef(Date.now()),
                [r, d] = i.useState(() => t$());
            (i.useEffect(() => {
                function e(e) {
                    return d(e);
                }
                return (
                    n.on("change", e),
                    d(n.state),
                    () => {
                        n.off("change", e);
                    }
                );
            }, [n]),
                i.useEffect(() => {
                    if (null == r || r.channels.length > 0 || s) return;
                    let n = Date.now(),
                        i = t$();
                    0 === i.channels.length || n - a.current < 10 * ep.A.Millis.SECOND
                        ? l(!0)
                        : ((a.current = Date.now()), t(new tZ(i, e)));
                }, [r, s, e]));
            let o = i.useRef(n);
            return (
                i.useLayoutEffect(() => {
                    o.current = n;
                }),
                i.useLayoutEffect(() => {
                    (r?.channels, r?.loadState, o.current.maybeLoadMore());
                }, [r?.channels, r?.loadState]),
                i.useEffect(
                    () => (tU.A.addChangeListener(n.reloadMessages), () => tU.A.removeChangeListener(n.reloadMessages)),
                    [n.reloadMessages],
                ),
                i.useEffect(
                    () => (
                        tz.Ay.addChangeListener(n.removeChannelsHiddenBySettings),
                        () => tz.Ay.removeChangeListener(n.removeChannelsHiddenBySettings)
                    ),
                    [n],
                ),
                i.useEffect(
                    () => (
                        tO.A.addChangeListener(n.removeChannelsHiddenBySettings),
                        () => tO.A.removeChangeListener(n.removeChannelsHiddenBySettings)
                    ),
                    [n],
                ),
                i.useEffect(
                    () => (
                        nV.A.addChangeListener(n.handleActiveThreadsStoreChange),
                        () => nV.A.removeChangeListener(n.handleActiveThreadsStoreChange)
                    ),
                    [n],
                ),
                [r, n]
            );
        })(g),
        { loadState: p, channels: N } = x,
        { maybeLoadMore: C } = I,
        E = (0, j.bG)([nh.Ay], () => nh.Ay.messageGroupSpacing);
    return ((n = g),
    (t = x),
    (s = I),
    i.useLayoutEffect(() => {
        let { scrollToChannelIndex: e } = t;
        s.clearScrollToChannelIndex();
        let { current: l } = n;
        if (null == l || null == e) return;
        let a = l.getScrollerNode()?.children;
        if (null == a) return;
        let i = a[e];
        if (null == i) return;
        let { scrollTop: r, offsetHeight: d } = l.getScrollerState();
        (i.offsetTop < r || i.offsetTop > r + d) && l.scrollTo({ to: i.offsetTop });
    }),
    (l = x),
    (r = I),
    i.useEffect(() => {
        function e() {
            let e = l.channels.find((e) => !e.collapsed);
            null != e && r.markChannelRead(e);
        }
        return (
            nm._.subscribe(ek.jej.MARK_TOP_INBOX_CHANNEL_READ, e),
            () => {
                nm._.unsubscribe(ek.jej.MARK_TOP_INBOX_CHANNEL_READ, e);
            }
        );
    }, [r, l.channels]),
    (d = I),
    i.useEffect(() => {
        function e(e) {
            if ((0, no.ue)()) return;
            let n = (0, nd.BF)(e)?.activeElement;
            (0, nd.Cw)(n) ||
                (((0, ng.cX)() || (0, ng.Sn)() ? e.metaKey : e.ctrlKey) &&
                    !e.shiftKey &&
                    !e.altKey &&
                    "z" === e.key &&
                    d.undoMarkChannelRead());
        }
        return (
            document.addEventListener("keydown", e),
            () => {
                document.removeEventListener("keydown", e);
            }
        );
    }, [d]),
    i.useEffect(
        () => (
            nc.h.subscribe("CONNECTION_OPEN", h),
            () => {
                nc.h.unsubscribe("CONNECTION_OPEN", h);
            }
        ),
        [h],
    ),
    (0, nu.Ay)(
        () => (
            nm._.subscribe(ek.jej.INBOX_MARK_ALL_UNREADS_READ, I.markAllRead),
            () => {
                nm._.unsubscribe(ek.jej.INBOX_MARK_ALL_UNREADS_READ, I.markAllRead);
            }
        ),
    ),
    0 === N.length)
        ? (0, a.jsx)(nf, {
              Icon: e$.InboxIcon,
              header: er.intl.string(er.t["6XMM+D"]),
              tip: nr().os?.family === "OS X" ? er.intl.string(er.t.w9uDOW) : er.intl.string(er.t.BiUJC6),
          })
        : (0, a.jsx)(f.hD, {
              navigator: A,
              children: (0, a.jsx)(f.PR, {
                  children: (e) => {
                      let { ref: n, ...t } = e;
                      return (0, a.jsxs)(v.Ch, {
                          ref: (e) => {
                              ((g.current = e), (n.current = e?.getScrollerNode() ?? null));
                          },
                          ...t,
                          onScroll: p === tV.Done ? void 0 : C,
                          className: m()(eB.XG, `group-spacing-${E}`),
                          children: [
                              c ? (0, a.jsx)(sc, { setSeenTutorial: u }) : null,
                              (function (e, n, t) {
                                  let {
                                          markChannelRead: s,
                                          markGuildRead: l,
                                          deleteChannel: i,
                                          toggle: r,
                                          getNumUnreadChannels: d,
                                      } = n,
                                      o = null;
                                  return nz().flatMap(e, (e) => {
                                      let n = e.sortOrder !== o;
                                      o = e.sortOrder;
                                      let c = [];
                                      return (
                                          n &&
                                              (e.hasLoadedAnything && e.sortOrder === tX.ReallyOldChannel
                                                  ? c.push(
                                                        (0, a.jsx)(
                                                            n3.A,
                                                            {
                                                                className: sr.y,
                                                                contentClassName: sr.$,
                                                                children: er.intl.string(er.t.roBMzj),
                                                            },
                                                            "old-divider",
                                                        ),
                                                    )
                                                  : e.hasLoadedAnything &&
                                                    e.sortOrder === tX.NoNotifications &&
                                                    c.push(
                                                        (0, a.jsx)(
                                                            n3.A,
                                                            {
                                                                className: sr.y,
                                                                contentClassName: sr.$,
                                                                children: er.intl.string(er.t["2Ys7nu"]),
                                                            },
                                                            "disabled-divider",
                                                        ),
                                                    )),
                                          c.push(
                                              (0, a.jsx)(
                                                  sa,
                                                  {
                                                      channel: e,
                                                      markChannelRead: s,
                                                      markGuildRead: l,
                                                      toggle: r,
                                                      deleteChannel: i,
                                                      onJump: t,
                                                      getNumUnreadChannels: d,
                                                  },
                                                  e.channelId,
                                              ),
                                          ),
                                          c
                                      );
                                  });
                              })(N, I, o),
                              p === tV.Done ? null : (0, a.jsx)(y.y, { className: sd.u1 }),
                          ],
                      });
                  },
              }),
          });
}
function sc(e) {
    let { setSeenTutorial: n } = e;
    return (0, a.jsxs)("div", {
        className: sd.d$,
        children: [
            (0, a.jsx)("div", {
                className: sd.cm,
                children: (0, a.jsx)(e$.InboxIcon, { size: "md", color: "currentColor" }),
            }),
            (0, a.jsxs)("div", {
                children: [
                    (0, a.jsx)(S.D, {
                        className: sd.__invalid_tutorialHeader,
                        variant: "heading-sm/semibold",
                        children: er.intl.string(er.t.vZPktJ),
                    }),
                    (0, a.jsx)(p.E, {
                        color: "text-default",
                        variant: "body-sm/normal",
                        children: er.intl.string(er.t.vWkIII),
                    }),
                    (0, a.jsx)("div", {
                        "data-button-hoisted-classname-wrapper": !0,
                        className: sd.dh,
                        children: (0, a.jsx)(N.$, {
                            variant: "primary",
                            size: "sm",
                            text: er.intl.string(er.t["+IrDzN"]),
                            onClick: n,
                        }),
                    }),
                ],
            }),
        ],
    });
}
function su() {
    return (0, a.jsx)(nf, {
        Icon: e$.InboxIcon,
        disableStars: !0,
        header: er.intl.string(er.t["KG/ynf"]),
        tip: er.intl.string(er.t.cvcKzX),
    });
}
function sh() {
    return (0, a.jsx)(ny, { onClick: () => nm._.dispatch(ek.jej.INBOX_MARK_ALL_UNREADS_READ) });
}
var sm = t(113164);
function sg(e) {
    let { tab: n, setTab: t, closePopout: s } = e,
        l = (0, eW.bG)([ev.A], () => ev.A.getOverdueMessageReminderCount());
    return (0, a.jsxs)("div", {
        className: sm.wx,
        children: [
            (0, a.jsxs)("div", {
                className: sm.qd,
                children: [
                    (0, a.jsx)(e$.InboxIcon, { size: "md", color: "currentColor", className: sm.yH }),
                    (0, a.jsx)(S.D, {
                        className: sm.Hi,
                        variant: "body-lg/semibold",
                        color: "interactive-text-active",
                        children: er.intl.string(er.t.GSmTKJ),
                    }),
                    (0, a.jsxs)(eq.s, {
                        className: sm.ne,
                        onClick: (e) => e.stopPropagation(),
                        focusProps: { enabled: !1 },
                        "aria-label": er.intl.string(er.t["8k+6QY"]),
                        children: [(0, a.jsx)(sA, { tab: n }), (0, a.jsx)(e8, { closePopout: s })],
                    }),
                ],
            }),
            (0, a.jsx)("div", {
                className: sm.YF,
                children: (0, a.jsxs)(eQ.V, {
                    selectedItem: n,
                    type: "top",
                    look: "brand",
                    onItemSelect: t,
                    className: sm.$H,
                    children: [
                        (0, a.jsx)(eQ.V.Item, {
                            id: d.Y2.UNREADS,
                            "aria-label": er.intl.string(er.t.sRUdB8),
                            className: sm.Mf,
                            children: (0, a.jsx)("span", { className: sm.Gn, children: er.intl.string(er.t.sRUdB8) }),
                        }),
                        (0, a.jsx)(eQ.V.Item, {
                            "aria-label": er.intl.string(er.t.GRZF96),
                            id: d.Y2.MENTIONS,
                            className: sm.Mf,
                            children: (0, a.jsx)("span", { className: sm.Gn, children: er.intl.string(er.t.GRZF96) }),
                        }),
                        (0, a.jsx)(eQ.V.Item, {
                            "aria-label": er.intl.string(er.t["2pAkDA"]),
                            id: d.Y2.BOOKMARKS,
                            className: sm.Mf,
                            children: (0, a.jsx)("span", {
                                className: sm.Gn,
                                children: er.intl.string(er.t["2pAkDA"]),
                            }),
                        }),
                        (0, a.jsx)(eQ.V.Item, {
                            "aria-label": er.intl.string(er.t.aUXxzT),
                            id: d.Y2.REMINDERS,
                            className: sm.Mf,
                            children: (0, a.jsx)("span", {
                                className: sm.Gn,
                                children:
                                    0 === l
                                        ? er.intl.string(er.t.aUXxzT)
                                        : er.intl.formatToPlainString(er.t["5en8ya"], { count: l }),
                            }),
                        }),
                        (0, a.jsx)(eQ.V.Item, {
                            "aria-label": er.intl.string(er.t.Fn6Odn),
                            id: d.Y2.SCHEDULED,
                            className: sm.Mf,
                            children: (0, a.jsx)("span", { className: sm.Gn, children: er.intl.string(er.t.Fn6Odn) }),
                        }),
                    ],
                }),
            }),
        ],
    });
}
function sA(e) {
    let { tab: n } = e;
    return n === d.Y2.UNREADS ? (0, a.jsx)(sh, {}) : n === d.Y2.MENTIONS ? (0, a.jsx)(na, {}) : null;
}
var sx = t(935063),
    sf = t(475743),
    sj = t(517019),
    sI = t(356622);
let sp = { offset: { left: 4, right: -12 } },
    sy = "Recent Mentions";
function sv(e, n) {
    nn.A.fetchRecentMentions({
        before: n,
        limit: 25,
        guildId: null != e && ns.Ay.guildFilter !== ek.KE7.ALL_SERVERS ? e.getGuildId() : null,
        roles: ns.Ay.roleFilter,
        everyone: ns.Ay.everyoneFilter,
    });
}
function sN(e) {
    let { onJump: n } = e,
        t = i.useRef(null),
        s = (0, O.A)("recents", t);
    ((0, ex.xN)(t), (0, ex.yW)(sy));
    let l = (0, j.bG)([en.A, nt.Ay], () => en.A.getChannel(nt.Ay.getChannelId())),
        {
            messages: r,
            hasMore: d,
            loading: o,
            guildFilter: c,
            roleFilter: u,
            everyoneFilter: h,
        } = (0, j.cf)([ns.Ay], () => ({
            messages: ns.Ay.getMentions(),
            hasMore: ns.Ay.hasMore,
            loading: ns.Ay.loading,
            guildFilter: ns.Ay.guildFilter,
            roleFilter: ns.Ay.roleFilter,
            everyoneFilter: ns.Ay.everyoneFilter,
        })),
        m = (0, sf.Ay)(c),
        g = (0, sf.Ay)(u),
        A = (0, sf.Ay)(h);
    (i.useEffect(() => {
        ns.Ay.hasLoadedEver
            ? ((null != m && c !== m) || (null != g && u !== g) || (null != A && h !== A)) && sv(l)
            : sv(l);
    }, [m, c, g, u, A, h, l]),
        (0, nu.Ay)(() => {
            r?.some(tL.$r) && (nn.A.clearMentions(), sv(l));
        }),
        (0, nu.l0)(() => {
            nn.A.truncateMentions(25);
        }));
    let x = i.useCallback(() => {
        let e = t.current?.getScrollerState();
        null != e &&
            e.scrollHeight - e.scrollTop - e.offsetHeight < 250 &&
            d &&
            !o &&
            sv(l, null != r && r.length > 0 ? r[r.length - 1].id : null);
    }, [d, o, l, r]);
    return null == r || (o && 0 === r.length)
        ? (0, a.jsx)("div", { className: eB.Lq, children: (0, a.jsx)(y.y, {}) })
        : 0 === r.length
          ? (0, a.jsx)(nf, { Icon: sx.AtIcon, header: er.intl.string(er.t.bgDz74), tip: er.intl.string(er.t.NS15vk) })
          : (0, a.jsx)(f.hD, {
                navigator: s,
                children: (0, a.jsx)(f.PR, {
                    children: (e) => {
                        let { ref: s, ...i } = e;
                        return (0, a.jsxs)(v.Ch, {
                            ref: (e) => {
                                ((t.current = e), (s.current = e?.getScrollerNode() ?? null));
                            },
                            className: eB.XG,
                            onScroll: d ? x : void 0,
                            ...i,
                            children: [
                                r.map((e) => (0, a.jsx)(sC, { message: e, onJump: n }, e.id)),
                                o
                                    ? (0, a.jsx)("div", { className: eB.Lq, children: (0, a.jsx)(y.y, {}) })
                                    : d
                                      ? (0, a.jsx)("div", {
                                            className: sI.u,
                                            children: (0, a.jsx)(N.$, {
                                                variant: "secondary",
                                                size: "sm",
                                                fullWidth: !0,
                                                text: er.intl.string(er.t.XBlaiC),
                                                onClick: () =>
                                                    sv(l, null != r && r.length > 0 ? r[r.length - 1].id : null),
                                            }),
                                        })
                                      : null,
                            ],
                        });
                    },
                }),
            });
}
function sC(e) {
    let { message: n, onJump: t } = e;
    if (null == n) return null;
    let s = en.A.getChannel(n.channel_id);
    if (null == s || (0, tS.Jm)(s) || (0, tS.$v)(s)) return null;
    let l = sj.A.didAgree(s.getGuildId()),
        i = !!(0, tS.Gc)(s) && !l;
    return (0, a.jsxs)("div", {
        className: eB.aP,
        children: [
            (0, a.jsx)(ec, {
                channel: s,
                onClick: (e) => (0, ex.KW)(n, sy, () => t(e)),
                collapsed: !1,
                itemId: `header-${n.id}`,
                children: (0, a.jsxs)(M.e, {
                    size: "sm",
                    className: ed.GC,
                    children: [
                        (0, a.jsx)(I.m, {
                            text: er.intl.string(er.t["+TSRGD"]),
                            ariaHidden: !0,
                            children: (0, a.jsx)(b.K, {
                                variant: "secondary",
                                "aria-label": er.intl.string(er.t["+TSRGD"]),
                                size: "sm",
                                icon: T.ChatArrowRightIcon,
                                onClick: (e) => (0, ex.KW)(n, sy, () => t(e)),
                            }),
                        }),
                        (0, a.jsx)(I.m, {
                            text: er.intl.string(er.t.e6RscS),
                            ariaHidden: !0,
                            children: (0, a.jsx)(b.K, {
                                variant: "secondary",
                                "aria-label": er.intl.string(er.t.e6RscS),
                                size: "sm",
                                icon: nG.CheckmarkLargeIcon,
                                onClick: () => nn.A.deleteRecentMention(n.id),
                            }),
                        }),
                    ],
                }),
            }),
            (0, a.jsx)("div", {
                children: (0, a.jsx)(
                    ef.A,
                    {
                        message: n,
                        channel: s,
                        className: eB.YD,
                        hideAccessories: i,
                        compact: ej.hH.getSetting(),
                        animateAvatar: !1,
                        focusProps: sp,
                        trackAnnouncementViews: !0,
                    },
                    n.id,
                ),
            }),
        ],
    });
}
var sE = t(559647),
    sS = t(285796),
    sM = t(588975),
    sb = t(403581),
    sR = t(738188),
    sL = t(404374),
    s_ = t(611371),
    sT = t(465794),
    sD = t(682901),
    sk = t(603037);
function sO(e) {
    let { text: n, isAtLimit: t, analyticsSection: s } = e;
    return (0, a.jsxs)("div", {
        className: sk.Zj,
        children: [
            t
                ? (0, a.jsx)(sR.WarningIcon, { size: "md", color: "currentColor", className: sk.QW })
                : (0, a.jsx)(sb.NitroWheelIcon, { size: "md", color: sL.k0.PREMIUM_TIER_2 }),
            (0, a.jsxs)(p.E, {
                variant: "body-xs/medium",
                color: "text-strong",
                className: sk.tD,
                children: [n, " ", (0, a.jsx)(s_.A, { className: sk.TN })],
            }),
            (0, a.jsx)(sT.A, {
                size: "sm",
                variantOverride: t ? void 0 : "primary",
                subscriptionTier: sD.pe.TIER_2,
                premiumModalAnalyticsLocation: { section: s },
            }),
        ],
    });
}
var sG = t(151282),
    sF = t(199160),
    sw = t(566908),
    sP = t(81369),
    sK = t(365809),
    sU = t(663341),
    sH = t(626891),
    sz = t(474218);
function sB() {
    return (0, a.jsx)("div", {
        className: sH.kL,
        children: (0, a.jsxs)("div", {
            className: sH.vW,
            children: [
                (0, a.jsx)("img", { src: sz.A, className: sH.Tn, alt: er.intl.string(er.t.SZVs3K) }),
                (0, a.jsx)(S.D, {
                    className: sH.wx,
                    variant: "heading-xl/semibold",
                    color: "text-default",
                    children: er.intl.string(er.t["C/j9NE"]),
                }),
                (0, a.jsx)("div", {
                    className: sH.rf,
                    children: (0, a.jsx)(p.E, {
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        children: er.intl.format(er.t.FAn5lu, {}),
                    }),
                }),
                (0, a.jsxs)("div", {
                    className: sH.qJ,
                    "aria-hidden": !0,
                    children: [
                        (0, a.jsxs)("div", {
                            className: sH.MK,
                            children: [
                                (0, a.jsx)(sX, {
                                    icon: sP.FileUpIcon,
                                    label: er.intl.string(er.t["d3+iYs"]),
                                    highlighted: !1,
                                }),
                                (0, a.jsx)(sX, {
                                    icon: sK.CalendarPlusIcon,
                                    label: er.intl.string(er.t["3+ii4F"]),
                                    highlighted: !0,
                                }),
                            ],
                        }),
                        (0, a.jsxs)("div", {
                            className: sH.RW,
                            children: [
                                (0, a.jsx)("div", {
                                    className: sH.$f,
                                    children: (0, a.jsx)(sU.PlusLargeIcon, {
                                        color: "currentColor",
                                        size: "custom",
                                        width: 16,
                                        height: 16,
                                    }),
                                }),
                                (0, a.jsx)(p.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: er.intl.string(er.t.fxxYiB),
                                }),
                            ],
                        }),
                    ],
                }),
            ],
        }),
    });
}
function sX(e) {
    let { icon: n, label: t, highlighted: s } = e;
    return (0, a.jsxs)("div", {
        className: m()(sH.KT, { [sH.$Y]: s }),
        children: [
            (0, a.jsx)(n, { size: "xs", color: "currentColor" }),
            (0, a.jsx)(p.E, { variant: "body-sm/medium", color: "text-default", children: t }),
        ],
    });
}
var sV = t(970244),
    sJ = t(927578);
t(938796);
var sY = t(408018),
    sZ = t(451909),
    sW = t(205120),
    s$ = t(91624);
function sq(e) {
    let { scheduledMessage: n, channel: t, onCancel: s } = e,
        [l, r] = i.useState(() => {
            let e = ej.D_.getSetting(),
                s = (0, sw.zs)(n.createArgs),
                l = sZ.Ay.unparse(s, t.id);
            return { textValue: l, richValue: (0, sY.x7)(e ? l : s) };
        }),
        d = i.useCallback((e, n, t) => {
            r({ textValue: n, richValue: t });
        }, []),
        o = n.scheduledMessageId,
        c = n.createArgs.flags,
        u = i.useCallback(
            (e, n, t) => {
                let { content: s } = t;
                return (0, sV.XM)({ scheduledMessageId: o, content: s, flags: c });
            },
            [o, c],
        ),
        h = i.useCallback(() => (0, sV.tu)(o), [o]);
    return (0, a.jsx)(sW.A, {
        channel: t,
        message: n.record,
        textValue: l.textValue,
        richValue: l.richValue,
        onCancel: s,
        onChange: d,
        onConfirmDelete: h,
        saveMessage: u,
        validateEdit: s$.R3,
        children: sQ,
    });
}
function sQ(e) {
    return (0, a.jsx)(s$.Nr, { ...e });
}
t(853297);
var s0 = t(757424);
let s1 = "Scheduled Messages",
    s3 = { offset: { left: 4, right: -12 } };
function s2(e) {
    let { onJump: n } = e;
    i.useEffect(() => {
        (0, sG.sy)();
    }, []);
    let t = (0, j.bG)([sF.A], () => sF.A.getScheduledMessagesForInbox()),
        s = (0, j.bG)([sF.A], () => sF.A.loading),
        l = (0, j.bG)([sF.A], () => sF.A.getMessagesPendingRemoval()),
        r = i.useMemo(
            () => Object.values(t).sort((e, n) => (new Date(e.sendAtTimestamp) > new Date(n.sendAtTimestamp) ? -1 : 1)),
            [t],
        ),
        { limit: d, isUpgradable: o } = (0, sw.yz)(),
        c = d > 0 && r.length >= d,
        u = i.useRef(null),
        h = (0, O.A)("scheduled-messages", u);
    return ((0, ex.xN)(u), (0, ex.yW)(s1), s)
        ? (0, a.jsx)("div", { className: eB.Lq, children: (0, a.jsx)(y.y, {}) })
        : 0 === r.length
          ? (0, a.jsx)(sB, {})
          : (0, a.jsxs)("div", {
                className: s0.MY,
                children: [
                    (0, a.jsx)(f.hD, {
                        navigator: h,
                        children: (0, a.jsx)(f.PR, {
                            children: (e) => {
                                let { ref: t, ...s } = e;
                                return (0, a.jsx)(v.Ch, {
                                    className: eB.XG,
                                    ref: (e) => {
                                        ((u.current = e), (t.current = e?.getScrollerNode() ?? null));
                                    },
                                    ...s,
                                    children: r.map((e) =>
                                        (0, a.jsx)(
                                            s7,
                                            {
                                                scheduledMessage: e,
                                                channelId: e.createArgs.channelId,
                                                isPendingRemoval: l.has(e.scheduledMessageId),
                                                onJump: n,
                                            },
                                            e.scheduledMessageId,
                                        ),
                                    ),
                                });
                            },
                        }),
                    }),
                    o ? (0, a.jsx)("div", { className: s0.fH, children: (0, a.jsx)(s6, { isAtLimit: c }) }) : null,
                ],
            });
}
function s6(e) {
    let { isAtLimit: n } = e,
        { analyticsLocations: s } = (0, F.Ay)(G.A.SCHEDULED_MESSAGES_LIST),
        l = i.useCallback(() => {
            (0, no.mM)(async () => {
                let { default: e } = await t.e(952582).then(t.bind(t, 853861));
                return (n) => (0, a.jsx)(e, { ...n, analyticsLocations: s });
            });
        }, [s]),
        r = (0, sJ.Dd)(sD.PremiumTypes.TIER_2);
    return (0, a.jsx)(sO, {
        text: n
            ? er.intl.format(er.t["2o4lgw"], { nitroTierName: r, onClick: l, premiumMax: 25 })
            : er.intl.formatToPlainString(er.t.WfTDdG, { nitroTierName: r }),
        isAtLimit: n,
        analyticsSection: ek.JJy.SCHEDULED_MESSAGES_LIST_UPSELL,
    });
}
let s7 = i.memo(function (e) {
    let { scheduledMessage: n, channelId: t, isPendingRemoval: s, onJump: l } = e,
        r = (0, j.bG)([en.A], () => en.A.getChannel(t)),
        { isError: d, stateMessage: o } = (0, sw.Y8)(n.state),
        c = ej.hH.useSetting(),
        [u, h] = i.useState(!1),
        g = i.useCallback(() => (0, sV.tu)(n.scheduledMessageId), [n.scheduledMessageId]),
        A = i.useCallback(() => {
            (0, sV.CI)({ scheduledMessage: n });
        }, [n]);
    return null == r
        ? (0, a.jsx)(s8, { scheduledMessageId: n.scheduledMessageId })
        : (0, a.jsxs)(
              "div",
              {
                  className: eB.aP,
                  children: [
                      (0, a.jsx)(ec, {
                          itemId: `header-${n.record.id}`,
                          channel: r,
                          onClick: (e) => (0, ex.n4)(r.id, r.guild_id, s1, () => l(e)),
                          collapsed: !1,
                          status: (0, a.jsx)(eA, {
                              type: d ? "error" : "normal",
                              text: d
                                  ? o
                                  : er.intl.formatToPlainString(er.t["CvHu/j"], {
                                        timestamp: new Date(n.sendAtTimestamp).valueOf(),
                                    }),
                          }),
                          children: (0, a.jsxs)(M.e, {
                              size: "sm",
                              className: ed.GC,
                              children: [
                                  (0, a.jsx)(I.m, {
                                      text: er.intl.string(er.t.JLba51),
                                      ariaHidden: !0,
                                      children: (0, a.jsx)(b.K, {
                                          variant: "secondary",
                                          size: "sm",
                                          icon: sE.SendMessageIcon,
                                          "aria-label": er.intl.string(er.t.JLba51),
                                          disabled: s,
                                          onClick: () => (0, sV.fK)(n.scheduledMessageId),
                                      }),
                                  }),
                                  (0, a.jsx)(I.m, {
                                      text: er.intl.string(er.t.ZXE1s4),
                                      ariaHidden: !0,
                                      children: (0, a.jsx)(b.K, {
                                          variant: "secondary",
                                          size: "sm",
                                          icon: _.PencilIcon,
                                          "aria-label": er.intl.string(er.t.ZXE1s4),
                                          disabled: s,
                                          onClick: () => h(!0),
                                      }),
                                  }),
                                  (0, a.jsx)(I.m, {
                                      text: er.intl.string(er.t.SBcdAN),
                                      ariaHidden: !0,
                                      children: (0, a.jsx)(b.K, {
                                          variant: "secondary",
                                          size: "sm",
                                          icon: X.ClockIcon,
                                          "aria-label": er.intl.string(er.t.SBcdAN),
                                          disabled: s,
                                          onClick: A,
                                      }),
                                  }),
                                  (0, a.jsx)(I.m, {
                                      text: er.intl.string(er.t.O3sL8F),
                                      ariaHidden: !0,
                                      children: (0, a.jsx)(b.K, {
                                          variant: "secondary",
                                          size: "sm",
                                          icon: sS.CircleXIcon,
                                          "aria-label": er.intl.string(er.t.O3sL8F),
                                          disabled: s,
                                          onClick: g,
                                      }),
                                  }),
                              ],
                          }),
                      }),
                      s
                          ? (0, a.jsx)(y.y, { className: eB.Lq })
                          : (0, a.jsxs)(a.Fragment, {
                                children: [
                                    (0, a.jsx)(
                                        ef.A,
                                        {
                                            message: n.record,
                                            channel: r,
                                            className: n.attachmentUploads.length > 0 ? s0.Mg : eB.YD,
                                            compact: c,
                                            animateAvatar: !1,
                                            focusProps: s3,
                                            inlineEditor: u
                                                ? (0, a.jsx)(sq, {
                                                      scheduledMessage: n,
                                                      channel: r,
                                                      onCancel: () => h(!1),
                                                  })
                                                : void 0,
                                        },
                                        n.record.id,
                                    ),
                                    n.attachmentUploads.length > 0 &&
                                        (0, a.jsxs)("div", {
                                            className: m()(s0.PI, { [s0.oE]: c }),
                                            children: [
                                                (0, a.jsx)(sM.AttachmentIcon, { size: "xs", color: "currentColor" }),
                                                (0, a.jsx)(p.E, {
                                                    variant: "body-sm/normal",
                                                    color: "text-subtle",
                                                    children: er.intl.format(er.t.ZJ1tPW, {
                                                        count: n.attachmentUploads.length,
                                                    }),
                                                }),
                                            ],
                                        }),
                                ],
                            }),
                  ],
              },
              n.record.id,
          );
});
function s8(e) {
    let { scheduledMessageId: n } = e;
    return (0, a.jsxs)("div", {
        className: m()(eB.aP, s0.Mh),
        children: [
            (0, a.jsxs)("div", {
                className: s0.WV,
                children: [
                    (0, a.jsx)("div", {
                        className: s0.V2,
                        children: (0, a.jsx)(C.CircleErrorIcon, {
                            size: "xxs",
                            color: E.A.colors.INTERACTIVE_TEXT_ACTIVE,
                        }),
                    }),
                    (0, a.jsx)(S.D, {
                        variant: "body-md/semibold",
                        color: "text-default",
                        children: er.intl.string(er.t.FpeuT5),
                    }),
                ],
            }),
            (0, a.jsx)(M.e, {
                size: "sm",
                className: ed.GC,
                children: (0, a.jsx)(I.m, {
                    text: er.intl.string(er.t.O3sL8F),
                    ariaHidden: !0,
                    children: (0, a.jsx)(b.K, {
                        variant: "secondary",
                        size: "sm",
                        icon: sS.CircleXIcon,
                        "aria-label": er.intl.string(er.t.O3sL8F),
                        onClick: () => (0, sV.tu)(n),
                    }),
                }),
            }),
        ],
    });
}
var s5 = t(211550);
function s4(e) {
    let {
        dialogClassName: n,
        tab: t,
        setTab: s,
        closePopout: l,
        handleMentionsJump: i,
        showTutorial: h,
        setSeenTutorial: m,
    } = e;
    return (0, a.jsx)(o.l, {
        "aria-label": er.intl.string(er.t.GSmTKJ),
        className: n,
        children: (0, a.jsx)("div", {
            className: s5.k,
            children: (0, a.jsx)(r.tH, {
                fallback: (0, a.jsx)(su, {}),
                children: (0, a.jsx)(c.F, {
                    component: (0, a.jsx)(sg, { tab: t, setTab: s, closePopout: l }),
                    children:
                        t === d.Y2.MENTIONS
                            ? (0, a.jsx)(sN, { onJump: i })
                            : t === d.Y2.BOOKMARKS
                              ? (0, a.jsx)(eJ, { closePopout: l, type: u.Yf.BOOKMARK }, "bookmarks")
                              : t === d.Y2.REMINDERS
                                ? (0, a.jsx)(eJ, { closePopout: l, type: u.Yf.REMINDER }, "reminders")
                                : t === d.Y2.SCHEDULED
                                  ? (0, a.jsx)(s2, { onJump: i })
                                  : (0, a.jsx)(so, { onJump: i, showTutorial: h, setSeenTutorial: m, closePopout: l }),
                }),
            }),
        }),
    });
}
