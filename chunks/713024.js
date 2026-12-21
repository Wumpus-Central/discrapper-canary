(t.r(n), t.d(n, { default: () => le }));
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
    y = t(834730),
    p = t(289873),
    v = t(516521),
    N = t(43990),
    C = t(695366),
    S = t(646514),
    E = t(534514),
    M = t(825484),
    b = t(408278),
    R = t(789645),
    L = t(440971),
    _ = t(22231),
    T = t(99677),
    D = t(442433),
    k = t(966608),
    O = t(928039),
    G = t(793574),
    w = t(688810),
    F = t(139286),
    P = t(559106),
    U = t(939249),
    K = t(320448),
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
    er = t(146587),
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
                        (0, a.jsx)(U.D, {
                            className: ed.YT,
                            onClick: l,
                            tabIndex: -1,
                            "aria-hidden": !0,
                            children: (0, a.jsx)(eu, { channel: n }),
                        }),
                        (0, a.jsx)(K.ChevronSmallRightIcon, { className: ed.ai, size: "xxs" }),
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
            (0, a.jsx)(E.D, {
                variant: "body-md/semibold",
                color: "text-default",
                className: ed.lz,
                children: (0, a.jsxs)(U.D, {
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
                                          ? S.A.colors.BACKGROUND_MOD_STRONG.css
                                          : S.A.colors.BACKGROUND_FEEDBACK_NOTIFICATION.css,
                                  }),
                              })
                            : null,
                    ],
                }),
            }),
            (0, a.jsx)(y.E, {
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
    return "" !== r ? (0, a.jsx)(U.D, { className: m()(ed.je, ed.J5), onClick: t, children: r }) : null;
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
        ? (0, a.jsx)(Y.A, {
              user: t,
              activities: l,
              applicationStream: i,
              voiceChannel: r,
              showVoiceLabelWithActivity: !0,
              hideTooltip: !0,
          })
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
            (0, a.jsx)(y.E, { variant: "body-sm/medium", color: "text-subtle", children: t }),
        ],
    });
}
var ex = t(642213),
    ef = t(636922),
    ej = t(253932),
    eI = t(576705),
    ey = t(927813),
    ep = t(704456),
    ev = t(85109);
t(321073);
var eN = t(403362),
    eC = t(741097),
    eS = t(470654);
function eE(e) {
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
    return eE(e).map((e) => e.saveData);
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
    ew = t(144273);
function eF(e) {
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
                (0, a.jsx)(E.D, {
                    className: eO.wx,
                    variant: "heading-xl/semibold",
                    color: "text-default",
                    children: er.intl.string(t ? er.t["5Iw19e"] : er.t["93WOd1"]),
                }),
                (0, a.jsx)("div", {
                    className: eO.rf,
                    children: (0, a.jsx)(y.E, {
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
                null != n && (n.getAvatarURL = () => ew.A),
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
                                          (0, a.jsx)(eU, {
                                              icon: eb.BookmarkIcon,
                                              label: er.intl.string(er.t.tpxJto),
                                              highlighted: !n,
                                          }),
                                          (0, a.jsx)(eU, {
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
function eU(e) {
    let { icon: n, label: t, highlighted: s } = e;
    return (0, a.jsxs)("div", {
        className: m()(eO.KT, { [eO.$Y]: s }),
        children: [
            (0, a.jsx)(n, { size: "xs", color: "currentColor" }),
            (0, a.jsx)(y.E, { variant: "body-sm/medium", color: "text-default", children: t }),
        ],
    });
}
function eK(e) {
    let { reminder: n, throttledNow: t } = e,
        { dueInText: s, isOverdue: l } = (0, ep.Ce)({ dueAt: n?.saveData.dueAt, now: t, type: ep.kh.SHORT });
    return null == n.saveData.dueAt || null == s ? null : (0, a.jsx)(eA, { type: l ? "error" : "normal", text: s });
}
var eH = t(143133),
    ez = t(216623),
    eB = t(664490),
    eX = t(294002),
    eV = t(414676);
let eJ = "Bookmarks",
    eY = "Reminders";
function eZ(e) {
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
                                s = new Map(eE(e).map((e) => [e.saveData.messageId, e]));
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
                (0, eS.A)());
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
                                await (0, ez.cf)(e);
                            } catch (e) {
                                t.current &&
                                    n(e?.body?.message ?? er.intl.string((0, eH.dU)(er.t.R0RpRX, eB.default.cS8bw3)));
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
                ? (0, a.jsx)(y.E, {
                      variant: "body-sm/medium",
                      color: "text-feedback-critical",
                      role: "alert",
                      className: eX.z3,
                      children: o,
                  })
                : null,
        h = l === u.Z7.LOADED_HAS_MORE,
        m = (0, j.bG)([ev.A], () => ev.A.getBookmarkCount()),
        g = t === u.Yf.BOOKMARK ? m : s.length,
        { analyticsLocations: A } = (0, w.Ay)(G.A.FOR_LATER_POPOUT);
    (0, F.A)(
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
        S = (0, O.A)("for-later", I);
    ((0, ex.xN)(I), (0, ex.yW)(t === u.Yf.BOOKMARK ? eJ : eY));
    let [E, M] = i.useState(new Date());
    return (i.useEffect(() => {
        let e = setInterval(() => M(new Date()), ey.A.Millis.MINUTE);
        return () => {
            clearInterval(e);
        };
    }, []),
    0 === s.length)
        ? l === u.Z7.LOADING || h
            ? (0, a.jsxs)("div", {
                  className: eX.MY,
                  children: [c, (0, a.jsx)("div", { className: eV.Lq, children: (0, a.jsx)(p.y, {}) })],
              })
            : (0, a.jsxs)(w.f5, { value: A, children: [c, (0, a.jsx)(eF, { type: t })] })
        : (0, a.jsx)(w.f5, {
              value: A,
              children: (0, a.jsxs)("div", {
                  className: eX.MY,
                  children: [
                      c,
                      (0, a.jsx)(f.hD, {
                          navigator: S,
                          children: (0, a.jsx)(f.PR, {
                              children: (e) => {
                                  let { ref: t, ...i } = e;
                                  return (0, a.jsxs)(v.Ch, {
                                      ref: (e) => {
                                          ((I.current = e), (t.current = e?.getScrollerNode() ?? null));
                                      },
                                      className: eV.XG,
                                      onScroll: h ? C : void 0,
                                      ...i,
                                      children: [
                                          s.map((e) =>
                                              (0, a.jsx)(
                                                  eW,
                                                  { savedMessage: e, closePopout: n, throttledNow: E, onRemove: d },
                                                  e.saveData.messageId,
                                              ),
                                          ),
                                          l === u.Z7.LOADING
                                              ? (0, a.jsx)("div", { className: eV.Lq, children: (0, a.jsx)(p.y, {}) })
                                              : h
                                                ? (0, a.jsx)("div", {
                                                      className: eX.u9,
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
function eW(e) {
    let { savedMessage: n, closePopout: t, throttledNow: s, onRemove: l } = e,
        r = (0, ep.vr)(n),
        d = i.useCallback(
            async (e) => {
                (await (0, ep.le)(n, r),
                    e.shiftKey || t(),
                    k.A.trackJump(n.saveData.channelId, n.saveData.messageId, null != n.saveData.dueAt ? eY : eJ));
            },
            [t, n, r],
        ),
        o = (0, j.bG)(
            [eI.A],
            () => !!(r?.type === ek.rbe.UNKNOWN || r?.isPrivate()) || eI.A.can(ek.xBc.VIEW_CHANNEL, r),
        );
    return null != r && null != n.message && o
        ? (0, a.jsxs)("div", {
              className: eV.aP,
              children: [
                  (0, a.jsx)(ec, {
                      itemId: `header-${n.message.id}`,
                      channel: r,
                      onClick: (e) => {
                          (d(e), t());
                      },
                      collapsed: !1,
                      status: null != n.saveData.dueAt ? (0, a.jsx)(eK, { reminder: n, throttledNow: s }) : null,
                      children: (0, a.jsx)(M.e, {
                          size: "sm",
                          className: ed.GC,
                          children: (0, a.jsx)(e$, { savedMessage: n, jumpToMessage: d, throttledNow: s, onRemove: l }),
                      }),
                  }),
                  (0, a.jsx)(
                      ef.A,
                      {
                          message: n.message,
                          channel: r,
                          className: eV.YD,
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
              className: m()(eV.aP, eX.tq),
              children: [
                  (0, a.jsxs)("div", {
                      className: eX.kb,
                      children: [
                          (0, a.jsx)("div", {
                              className: eX.Bx,
                              children: (0, a.jsx)(C.CircleErrorIcon, {
                                  size: "xxs",
                                  color: S.A.colors.INTERACTIVE_TEXT_ACTIVE,
                              }),
                          }),
                          (0, a.jsx)(E.D, {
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
function e$(e) {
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
var eq = t(164636),
    eQ = t(912592),
    e0 = t(890856),
    e1 = t(761508),
    e3 = t(214947),
    e2 = t(711950),
    e6 = t(322387),
    e8 = t(912309),
    e7 = t(129230),
    e5 = t(198476);
function e4(e) {
    let { closePopout: n } = e,
        t = (0, e8.kX)();
    return (0, a.jsx)(I.m, {
        asContainer: !0,
        text: er.intl.string(er.t["lMR96+"]),
        children: (0, a.jsxs)(U.D, {
            "aria-label": `${er.intl.string(er.t["lMR96+"])}, ${t}`,
            className: e5.b,
            onClick: () => {
                (e7.default.track(ek.HAw.NOTIFICATION_CENTER_ACTION, {
                    action_type: e6.e1.FRIEND_REQUESTS_BUTTON_CLICK,
                }),
                    e2.A.transitionToSection(ek.m3P.PENDING, { explicit: !0 }),
                    n());
            },
            children: [
                (0, a.jsx)(e3.FriendsIcon, { size: "xs", color: "currentColor" }),
                t > 0 && (0, a.jsx)(B.hV, { count: t, color: S.A.colors.BACKGROUND_MOD_STRONG.css, className: e5.D }),
            ],
        }),
    });
}
var e9 = t(165862),
    ne = t(477782),
    nn = t(265872),
    nt = t(783977),
    ns = t(378939),
    nl = t(309010),
    na = t(849171);
function ni(e) {
    let { closePopout: n, onSelect: t } = e,
        s = (0, j.bG)([en.A, nl.Ay], () => en.A.getChannel(nl.Ay.getChannelId())),
        {
            everyoneFilter: l,
            roleFilter: i,
            guildFilter: r,
        } = (0, j.cf)([na.Ay], () => {
            let { everyoneFilter: e, roleFilter: n, guildFilter: t } = na.Ay;
            return { everyoneFilter: e, roleFilter: n, guildFilter: t };
        });
    return (0, a.jsxs)(e9.W, {
        "data-menu-migrated-auto": !0,
        navId: "mentions-filter",
        "aria-label": er.intl.string(er.t.pEasFX),
        onClose: n,
        onSelect: t,
        children: [
            (0, a.jsx)(ne.sL, {
                id: "Everyone",
                label: er.intl.string(er.t.cdyUsV),
                action: function () {
                    ns.A.setGuildFilter({ everyoneFilter: !l });
                },
                checked: l,
            }),
            (0, a.jsx)(ne.sL, {
                id: "Roles",
                label: er.intl.string(er.t.lZejCq),
                action: function () {
                    ns.A.setGuildFilter({ roleFilter: !i });
                },
                checked: i,
            }),
            null == s || s.isPrivate()
                ? null
                : (0, a.jsx)(ne.sL, {
                      id: "All Servers",
                      label: er.intl.string(er.t.GWMA6s),
                      action: function () {
                          ns.A.setGuildFilter({
                              guildFilter: r === ek.KE7.THIS_SERVER ? ek.KE7.ALL_SERVERS : ek.KE7.THIS_SERVER,
                          });
                      },
                      checked: r === ek.KE7.ALL_SERVERS,
                  }),
        ],
    });
}
function nr() {
    let e = i.useRef(null);
    return (0, a.jsx)(nn.Y, {
        targetElementRef: e,
        align: "right",
        animation: nn.Y.Animation.NONE,
        position: "bottom",
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, a.jsx)(ni, { closePopout: n });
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
                    icon: nt.FiltersHorizontalIcon,
                    onClick: t,
                }),
            });
        },
    });
}
var nd = t(481613),
    no = t.n(nd),
    nc = t(621466),
    nu = t(192308),
    nh = t(73153),
    nm = t(964486),
    ng = t(775602),
    nA = t(203982),
    nx = t(723702),
    nf = t(303727),
    nj = t(435842);
function nI(e) {
    let { Icon: n, header: t, tip: s, disableStars: l } = e;
    return (0, a.jsxs)("div", {
        className: nj.kL,
        children: [
            (0, a.jsxs)("div", {
                className: nj.zc,
                children: [
                    (0, a.jsx)(n, { color: "currentColor", size: "custom", className: nj.Kk, width: 36, height: 36 }),
                    l ? null : (0, a.jsx)(nf.A, { className: nj.uf }),
                ],
            }),
            (0, a.jsx)(E.D, { className: nj.wx, variant: "heading-xl/semibold", children: t }),
            (0, a.jsxs)(y.E, {
                color: "text-default",
                variant: "body-xs/normal",
                children: [
                    l
                        ? null
                        : (0, a.jsxs)(y.E, {
                              tag: "span",
                              className: nj.PP,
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
var ny = t(862482),
    np = t(143838),
    nv = t(640238);
function nN(e) {
    let { onClick: n } = e,
        [t, s] = i.useState(!1);
    function l() {
        (n(),
            e7.default.track(ek.HAw.INBOX_CHANNEL_ACKED, {
                marked_all_channels_as_read: !0,
                num_unread_channels_remaining: 0,
            }));
    }
    return (0, a.jsxs)(a.Fragment, {
        children: [
            t ? (0, a.jsx)(nC, { confirm: l, cancel: () => s(!1) }) : null,
            (0, a.jsx)(I.m, {
                text: er.intl.string(er.t["8k+6QY"]),
                children: (0, a.jsx)(b.K, {
                    variant: "secondary",
                    "aria-label": er.intl.string(er.t["8k+6QY"]),
                    size: "sm",
                    icon: np.DoubleCheckmarkIcon,
                    onClick: function (e) {
                        e.shiftKey ? l() : s(!0);
                    },
                }),
            }),
        ],
    });
}
function nC(e) {
    let { cancel: n, confirm: t } = e;
    return (0, a.jsx)(nv.M, {
        dismissable: !0,
        header: er.intl.string(er.t.h4bVZ2),
        confirmText: er.intl.string(er.t.e6RscS),
        cancelText: er.intl.string(er.t["ETE/oC"]),
        confirmButtonColor: ny.$n.Colors.BRAND,
        onCancel: n,
        onConfirm: t,
        children: (0, a.jsx)(y.E, {
            color: "text-default",
            variant: "body-sm/normal",
            children: er.intl.string(er.t["0MQ0Bf"]),
        }),
    });
}
var nS = t(534798),
    nE = t(717421),
    nM = t(334738),
    nb = t(149468),
    nR = t(378570),
    nL = t(847374),
    n_ = t(907847);
function nT(e) {
    let { collapsed: n, onClick: t } = e,
        s = er.intl.string(n ? er.t.dcl9MQ : er.t.iTcuma);
    return (0, a.jsx)(I.m, {
        text: s,
        ariaHidden: !0,
        children: (0, a.jsx)(U.D, {
            className: n_.x6,
            "aria-label": s,
            onClick: t,
            children: (0, a.jsx)(nL.ChevronSmallDownIcon, { className: m()(n_.ai, { [n_.yZ]: n }), size: "xs" }),
        }),
    });
}
var nD = t(585517);
let nk = { height: 0, opacity: 0, config: { tension: 280, friction: 32, clamp: !0 } },
    nO = { height: "auto", opacity: 1, config: { tension: 280, friction: 32, clamp: !0 } };
function nG(e) {
    let { collapsed: n, children: t } = e,
        s = i.useRef(null),
        [l, r] = (0, nE.z)(() => (n ? nk : nO), "respect-motion-settings", []),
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
                          immediate: ng.Ay.useReducedMotion,
                      })
                    : r({
                          from: { height: 0, opacity: 0 },
                          to: { height: e, opacity: 1 },
                          immediate: ng.Ay.useReducedMotion,
                          onRest: (e) => {
                              e.finished && r({ height: "auto", immediate: !0 });
                          },
                      }));
        }, [n, r]),
        (0, a.jsx)(nS.animated.div, {
            className: nD.r,
            style: l,
            children: (0, a.jsx)("div", { ref: s, inert: !!n || void 0, children: t }),
        })
    );
}
var nw = t(311283),
    nF = t(933832);
function nP(e) {
    let { channel: n, markChannelRead: t, markGuildRead: s, getNumUnreadChannels: l } = e,
        i = (0, nw.A)() && null != n.guildId;
    return (0, a.jsx)(I.m, {
        text: i ? er.intl.string(er.t["5lLMhM"]) : er.intl.string(er.t.e6RscS),
        ariaHidden: !0,
        children: (0, a.jsx)(b.K, {
            variant: "secondary",
            "aria-label": i ? er.intl.string(er.t["5lLMhM"]) : er.intl.string(er.t.e6RscS),
            size: "sm",
            icon: i ? np.DoubleCheckmarkIcon : nF.CheckmarkLargeIcon,
            onClick: function () {
                (i && null != n.guildId ? s(n.guildId) : t(n),
                    (0, nb.zV)(ek.HAw.INBOX_CHANNEL_ACKED, {
                        channel_id: n.channelId,
                        guild_id: n.guildId,
                        marked_all_channels_as_read: !1,
                        num_unread_channels_remaining: l() - 1,
                    }));
            },
        }),
    });
}
var nU = t(782603),
    nK = t(461678),
    nH = t(914703);
function nz(e) {
    let { channel: n } = e,
        t = i.useRef(null);
    return (0, a.jsx)(nn.Y, {
        targetElementRef: t,
        align: "right",
        animation: nn.Y.Animation.NONE,
        position: "bottom",
        renderPopout: (e) =>
            n.isThread()
                ? (0, a.jsx)(nH.A, {
                      ...e,
                      channel: n,
                      navId: "recents-thread-notifications",
                      label: er.intl.string(er.t.ljs3Oe),
                  })
                : (0, a.jsx)(nK.A, {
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
                    icon: nU.BellIcon,
                    variant: "secondary",
                    size: "sm",
                    onClick: n,
                }),
            });
        },
    });
}
var nB = t(435558),
    nX = t.n(nB),
    nV = t(284951),
    nJ = t(218152),
    nY = t(970278),
    nZ = t(747926),
    nW = t(661191),
    n$ = t(37411),
    nq = t(278489);
function nQ(e) {
    let { channel: n, channelRecord: t, deleteChannel: s } = e,
        l = (0, j.yK)(
            [nY.A, en.A],
            () =>
                nX()(nY.A.getThreadsForParent(t.guild_id, t.id))
                    .values()
                    .filter((e) => {
                        let { id: t } = e;
                        return nW.default.compare(t, n.oldestReadMessageId) > 0;
                    })
                    .map((e) => {
                        let { id: n } = e;
                        return en.A.getChannel(n);
                    })
                    .filter(eN.Vq)
                    .sort((e, n) => nW.default.compare(e.id, n.id))
                    .value(),
            [n.oldestReadMessageId, t.guild_id, t.id],
        ),
        r = i.useCallback((e, n) => {
            (0, nZ.JA)(e, n, n$.H9.INBOX);
        }, []);
    return (
        i.useEffect(() => {
            null == t ||
                !n.isFullyLoaded ||
                n.hasError ||
                n.collapsed ||
                0 !== l.length ||
                ((0, nM.I_)(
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
            className: nq.k,
            children: l.map((e) =>
                (0, a.jsx)(
                    nJ.Cp,
                    { channel: t, children: (0, a.jsx)(nV.Ay, { className: nq.u, threadId: e.id, goToThread: r }) },
                    e.id,
                ),
            ),
        })
    );
}
var n0 = t(536637),
    n1 = t.n(n0),
    n3 = t(123292),
    n2 = t(857069),
    n6 = t(202501),
    n8 = t(33358),
    n7 = t(384231),
    n5 = t(207133),
    n4 = t(704413),
    n9 = t(9842),
    te = t(994500),
    tn = t(320889),
    tt = t(143413),
    ts = t(763754),
    tl = t(467073),
    ta = t(491182),
    ti = t(860227),
    tr = t(336032),
    td = t(21299),
    to = t(754459),
    tc = t(538355),
    tu = t(824556),
    th = t(699352),
    tm = t(715628),
    tg = t(752636),
    tA = t(842787),
    tx = t(268719),
    tf = t(234957),
    tj = t(888675),
    tI = t(381941),
    ty = t(845806),
    tp = t(13673);
let tv = i.memo(function e(n) {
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
        g = (0, j.bG)([n9.A], () => n9.A.getMessageByReference(h)),
        A = (0, j.bG)([en.A], () =>
            l.type === ek.lAJ.THREAD_STARTER_MESSAGE && g.state === n9.a.LOADED
                ? en.A.getChannel(g.message.channel_id)
                : null,
        ),
        x = ej.X6.useSetting(),
        f = ej.hD.useSetting(),
        I = ej.rs.useSetting(),
        y = ej.kt.useSetting(),
        p = (0, n7.S)((l.editedTimestamp ?? l.timestamp).valueOf()),
        v = (0, n5.A)(s?.id),
        { disableReactionCreates: N } = (0, tl.A)(s),
        { setPopout: C } = (0, to.A)(l.id, tI.Fd),
        S = (0, td.VL)(l, s, C, v),
        {
            content: E,
            hasSpoilerEmbeds: M,
            hasBailedAst: b,
        } = (0, tc.A)(l, {
            hideSimpleEmbedContent: f && I,
            allowList: p,
            allowHeading: p,
            allowLinks: !0,
            previewLinkTarget: !0,
        }),
        R = (0, ts.Ay)(l),
        L = (0, j.bG)(
            [en.A],
            () => l.hasFlag(ek.pr7.HAS_THREAD) && en.A.getChannel(nW.default.castMessageIdAsChannelId(l.id)),
        ),
        _ = l.type === ek.lAJ.THREAD_STARTER_MESSAGE && g.state === n9.a.LOADED && null != A,
        T = !_ && void 0 === t,
        D = (0, tu.A)({ message: l, channel: s, announcementEnabled: T }),
        k = (0, n8.P)(l),
        O = (0, tn._f)(l.id, l.channel_id),
        G = (0, n4.A)(l),
        w = (0, ti.fF)(l);
    return _
        ? (0, a.jsx)(e, { ...n, message: g.message, channel: A, hasThread: !1 })
        : (te.A.isBlockedForMessage(l) ? (t = er.t["+FcYM/"]) : te.A.isIgnoredForMessage(l) && (t = er.t["VFWjc+"]),
            void 0 !== t)
          ? (0, a.jsx)(tN, { className: r, compact: i, count: 1, collapsedReason: t })
          : (0, a.jsx)(ta.A, {
                compact: i,
                className: m()(r, { [tp.M1]: (0, eL.ec)(l), [tp.XN]: c, [tp._A]: n.isGroupStart }),
                childrenRepliedMessage: (0, tf.A)(l, s, h, g, i),
                childrenHeader: (0, tg.A)({ ...n, author: R, guildId: s.guild_id }),
                childrenAccessories: (0, a.jsx)(tr.iV, {
                    renderAccessories: th.A,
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
                    gifAutoPlay: y,
                    poll: G,
                    showListsAndHeaders: p,
                    showMaskedLinks: p,
                    shouldHideMediaOptions: v,
                    enabledContentHarmTypeFlags: k,
                    ctaButtonType: O,
                    onMediaItemContextMenu: S,
                }),
                childrenExecutedCommand: (0, tx.A)(l, s, i),
                childrenMessageContent: (0, tm.A)(n, E),
                childrenSystemMessage: (0, tA.A)(n),
                onContextMenu: d,
                onClick: o,
                hasThread: !1 !== u && null != L && l.hasFlag(ek.pr7.HAS_THREAD),
                hasReply: l.type === ek.lAJ.REPLY,
                isSystemMessage: (0, tt.A)(l),
                messageRef: D,
                author: R,
                "aria-labelledby": w,
                "aria-roledescription": er.intl.string(er.t.BAB0yK),
            });
});
function tN(e) {
    let { className: n, count: t, compact: s, collapsedReason: l } = e;
    return (0, a.jsx)(ta.A, {
        className: n,
        compact: s,
        role: "group",
        childrenMessageContent: (0, a.jsx)(tj.A, {
            compact: s,
            className: ty.L9,
            iconNode: (0, a.jsx)(R.XSmallIcon, { size: "md", color: "currentColor", className: ty.Q6 }),
            children: (0, a.jsx)("div", { className: ty.Fo, children: er.intl.format(l, { count: t }) }),
        }),
    });
}
var tC = t(5377),
    tS = t(222831);
function tE(e) {
    let { className: n, onJump: t } = e,
        [s, l] = i.useState(!1);
    return (0, a.jsx)(U.D, {
        className: m()(tS.n, n),
        onClick: function (e) {
            (l(!0), t(e));
        },
        children: s
            ? (0, a.jsx)(p.y, { type: p.y.Type.PULSING_ELLIPSIS })
            : (0, a.jsx)(y.E, { variant: "body-xs/medium", className: tS.Q, children: er.intl.string(er.t.k5WiPf) }),
    });
}
var tM = t(143236),
    tb = t(323073),
    tR = t(626584),
    tL = t(181079),
    t_ = t(567035),
    tT = t(679164),
    tD = t(439147),
    tk = t(455234),
    tO = t(862544),
    tG = t(863005),
    tw = t(152007),
    tF = t(607508),
    tP = t(594061),
    tU = t(617617),
    tK = t(95701),
    tH = t(808728),
    tz = t(596344),
    tB = t(711014),
    tX = t(543465),
    tV = t(790782),
    tJ =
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
    tY = (((l = {}).Loading = "loading"), (l.Loaded = "loaded"), (l.Done = "done"), l);
let tZ = new tR.A("UnreadsLoader"),
    tW = "1539033557786173450";
class t$ extends tM.EventEmitter {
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
                let n = tq(e, !1);
                if (n.messages.some(tT.$r)) return (k.A.clearChannel(e.channelId), { ...e, messages: [] });
                return n;
            }
            case "nsfw":
            case "guild-events":
                return { ...e, isFullyLoaded: !0, hasLoadedAnything: !0 };
            case "forum": {
                let n = nY.A.hasLoaded(e.guildId);
                return { ...e, isFullyLoaded: n, hasLoadedAnything: !0 };
            }
            default:
                return (0, eN.xb)(e);
        }
    }
    reloadMessages = () => {
        this.setState({
            channels: this.state.channels.map((e) =>
                "messages" === e.type && e.hasLoadedAnything ? tq(e, !1, !0) : e,
            ),
        });
    };
    getNumUnreadChannels = () => this.state.channels.length;
    markChannelRead = (e) => {
        let { channelId: n, newestUnreadMessageId: t } = e,
            s = el.Ay.getMentionCount(n),
            l = el.Ay.getIsMentionLowImportance(n);
        "guild-events" === e.type
            ? nM.hK(e.guildId, tV.P.GUILD_EVENT, t)
            : nM.I_(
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
              ng.Ay.useReducedMotion && this.deleteChannel(n),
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
        if ("guild-events" === t.type) nM.hK(t.guildId, tV.P.GUILD_EVENT, t.oldestReadMessageId);
        else if (!(s > 0) || n.lowImportance || el.Ay.getIsMentionLowImportance(t.channelId))
            ((l = n.lowImportance || el.Ay.getIsMentionLowImportance(t.channelId)),
                nM.I_(
                    t.channelId,
                    { section: ek.JJy.INBOX, object: ek.ZSU.UNDO_MARK_AS_READ, objectType: ek.btD.ACK_MANUAL },
                    !0,
                    void 0,
                    t.oldestReadMessageId,
                ));
        else {
            let n = t.oldestReadMessageId;
            ((null == n || "0" === String(n)) &&
                (n = nW.default.atPreviousMillisecond(t.oldestUnreadMessageId ?? t.channelId)),
                (e = (0, tD.Q)(t.channelId, n, s)));
        }
        if (null != e) {
            this.undoInFlight = !0;
            try {
                await e;
            } catch (e) {
                tZ.error("Failed to restore unread state", e);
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
                (0, tO.default)(t.channelId, {
                    section: ek.JJy.INBOX,
                    object: ek.ZSU.UNDO_MARK_AS_READ,
                    objectType: ek.btD.ACK_MANUAL,
                }));
    };
    markGuildRead = (e) => {
        ((0, t_.A)([e], ek.JJy.INBOX),
            this.setState({ channels: this.state.channels.filter((n) => n.guildId !== e) }),
            this.maybeLoadMore());
    };
    deleteChannel = (e) => {
        (this.setState({
            scrollToChannelIndex: nX().findIndex(this.state.channels, (n) => n.channelId === e),
            channels: this.state.channels.filter((n) => n.channelId !== e),
        }),
            this.maybeLoadMore());
    };
    markAllRead = () => {
        (nM.Uq(
            this.state.channels.map((e) => ({
                channelId: e.channelId,
                messageId: e.newestUnreadMessageId,
                readStateType: "guild-events" === e.type ? tV.P.GUILD_EVENT : tV.P.CHANNEL,
            })),
        ),
            this.setState({ channels: [] }));
    };
    toggle = (e) => {
        let { channelId: n, guildId: t } = e,
            { channels: s, collapsedChannels: l, loadState: a } = this.state,
            i = nX().findIndex(s, (e) => e.channelId === n),
            r = s[i],
            d = !r.collapsed;
        ((l[n] = d),
            (0, tP.ji)(
                t,
                "guild-events" === r.type ? tW : n,
                (e) => {
                    e.collapsedInInbox = d;
                },
                tP.Sb.FREQUENT_USER_ACTION,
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
                    if ("guild-events" === e.type) return t0(e.guildId);
                    if (tX.Ay.isGuildOrCategoryOrChannelMuted(e.guildId, e.channelId)) return !0;
                    let n = en.A.getChannel(e.channelId);
                    return (
                        null != n &&
                        (n.isThread()
                            ? tw.A.isMuted(n.id) || !tw.A.hasJoined(n.id)
                            : 0 === e.mentionCount && tX.Ay.resolveUnreadSetting(n) !== tV.e.ALL_MESSAGES)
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
                let n = nY.A.hasLoaded(e.guildId);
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
                            let t = tq(e, !0);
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
                                    ...tq(e, !0),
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
function tq(e, n) {
    let t = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        s = tz.A.getMessages(e.channelId),
        l = s
            .toArray()
            .filter(
                (n) =>
                    nW.default.compare(n.id, e.oldestReadMessageId) > 0 &&
                    0 >= nW.default.compare(n.id, e.newestUnreadMessageId),
            );
    if (l.length === e.messages.length && l.every((n, t) => e.messages[t] === n) && t) return e;
    let a = null != s.getAfter(e.oldestReadMessageId) || l[0]?.id === e.oldestUnreadMessageId,
        i = l[l.length - 1],
        r = nW.default.compare(i?.id, e.newestUnreadMessageId) >= 0 || l.length >= 25;
    return {
        ...e,
        messages: l,
        hasLoadedAnything: e.hasLoadedAnything || a || n,
        hasLoadedFirst: e.hasLoadedFirst || a || n,
        isFullyLoaded: e.isFullyLoaded || (a && r) || (n && !s.hasMoreAfter),
    };
}
function tQ() {
    var e;
    let n,
        t = (function () {
            let e = {},
                n = tU.A.settings.guilds?.guilds ?? {};
            for (let t in n)
                for (let s in n[t].channels) {
                    if (s === tW) {
                        e[nW.default.cast(t)] = n[t].channels[s].collapsedInInbox;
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
            en.A.getSortedPrivateChannels().forEach((t) => t1(e, n, null, t.id)),
            tB.Ay.getFlattenedGuildIds().forEach((t) => {
                if (null == t) return;
                let s = tH.A.getSelectableChannelIds(t),
                    l = tG.A.getActiveJoinedUnreadThreadsForGuild(t);
                (s.forEach((s) => {
                    t1(e, n, t, s);
                    let a = l[s] ?? {};
                    for (let s in a) t1(e, n, t, s);
                }),
                    (function (e, n, t) {
                        if (t0(t) || !el.Ay.hasUnreadOrMentions(t, tV.P.GUILD_EVENT)) return;
                        let s = el.Ay.lastMessageId(t, tV.P.GUILD_EVENT);
                        if (null == s) return;
                        let l = nW.default.cast(t),
                            a = el.Ay.ackMessageId(t, tV.P.GUILD_EVENT);
                        if (null == a) {
                            let e = et.A.getGuild(t);
                            if (e?.joinedAt == null) return;
                            a = nW.default.fromTimestamp(e.joinedAt.getTime());
                        }
                        nW.default.compare(a, s) >= 0 ||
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
                                mentionCount: el.Ay.getMentionCount(t, tV.P.GUILD_EVENT),
                                sortOrder: 5,
                                order: 0,
                            });
                    })(e, n, t));
            }),
            nX().sortBy(n, (e) => e.sortOrder)),
        l = nX()
            .uniq(s.map((e) => e.guildId))
            .filter(eN.Vq);
    return (
        nh.h.dispatch({ type: "INBOX_OPEN", guildIds: l }),
        { collapsedChannels: t, loadState: "loaded", channels: s, scrollToChannelIndex: null }
    );
}
function t0(e) {
    return tX.Ay.isMuted(e) || tX.Ay.isMuteScheduledEventsEnabled(e);
}
function t1(e, n, t, s) {
    if (null == s) return;
    let l = en.A.getChannel(s);
    if (null == l || (!tK.Le.has(l.type) && tX.Ay.isGuildOrCategoryOrChannelMuted(t, l.id))) return;
    if (l.isPrivate()) {
        if (0 === el.Ay.getMentionCount(s)) return;
    } else if (!(0, tk.Y)(l) && 0 === el.Ay.getMentionCount(s)) return;
    if (!l.isPrivate() && !eI.A.can(ek.xBc.READ_MESSAGE_HISTORY, l)) return;
    let a = el.Ay.ackMessageId(s);
    if (null == a) {
        let e = et.A.getGuild(l.guild_id);
        if (null == e || null == e.joinedAt) return;
        a = nW.default.fromTimestamp(e.joinedAt.getTime());
    }
    let i = el.Ay.getOldestUnreadMessageId(s),
        r = el.Ay.lastMessageId(s),
        d = el.Ay.getMentionCount(s),
        o = d > 0 || l.isPrivate();
    if (null == r || nW.default.compare(a, r) >= 0) return;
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
            if (tL.A.isFavorite(n)) return 0;
            if (s.isPrivate()) return 1;
            if (el.Ay.getMentionCount(n) > 0) return el.Ay.getIsMentionLowImportance(n) ? 3 : 2;
            if (null != t) {
                let e = nW.default.extractTimestamp(t);
                if (Date.now() - e > t2) return 8;
                if (Date.now() - e > t3) return 6;
            }
            if (s.isThread()) {
                let e = (0, tF.l)(s);
                return e === n$.CP.ALL_MESSAGES ? 4 : e === n$.CP.NO_MESSAGES ? 7 : 5;
            }
            {
                let t = tX.Ay.getChannelMessageNotifications(e, n),
                    s = t === ek.orn.NULL ? tX.Ay.getMessageNotifications(e) : t;
                return s === ek.orn.ALL_MESSAGES ? 4 : s === ek.orn.NO_MESSAGES ? 7 : 5;
            }
        })(t, s, r),
        order: 0,
    };
    (0, tb.qR)(l)
        ? n.push({ ...c, type: "nsfw" })
        : l.isForumLikeChannel()
          ? n.push({ ...c, type: "forum" })
          : n.push({ ...c, type: "messages", messages: [] });
}
let t3 = 2 * ey.A.Millis.DAY,
    t2 = 10 * ey.A.Millis.DAY;
var t6 = t(743373);
let t8 = { left: 4, right: -12 },
    t7 = [ek.lAJ.THREAD_CREATED];
function t5(e) {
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
        c = t7.includes(t.type);
    return (0, a.jsx)(P.vN, {
        offset: t8,
        children: (0, a.jsxs)("div", {
            className: t6.zC,
            onKeyDown: o,
            ...d,
            children: [
                !c && (0, a.jsx)(tE, { className: t6.nn, onJump: (e) => r(e, t.id) }),
                (0, a.jsx)(tv, {
                    id: t.id,
                    message: t,
                    channel: n,
                    className: t6.iU,
                    compact: s,
                    animateAvatar: !1,
                    isGroupStart: l,
                }),
            ],
        }),
    });
}
function t4(e) {
    let { channel: n, channelRecord: t, gotoChannel: s } = e,
        l = ej.hH.useSetting(),
        i = 0 === n.messages.length || n1()(n.messages[0].timestamp).isSame(n1()(), "day"),
        r = [],
        d = null,
        o = null,
        c = n.messages.slice(0, 25);
    c.forEach((e) => {
        if (!i && (null == d || !d.isSame(e.timestamp, "day"))) {
            let n = (0, tC.i$)(e.timestamp, "LL");
            (r.push((0, a.jsx)(n6.A, { className: t6.yF, children: n }, n)), (d = n1()(e.timestamp)));
        }
        let n = null == o || (0, n2.A)(t, o, e);
        ((o = e),
            r.push((0, a.jsx)(t5, { channel: t, message: e, compact: l, isGroupStart: n, gotoChannel: s }, e.id)));
    });
    let u = c[c.length - 1];
    return (
        null != u &&
            0 > nW.default.compare(u.id, n.newestUnreadMessageId) &&
            r.push(
                (0, a.jsx)(
                    "div",
                    {
                        className: t6.Gr,
                        children: (0, a.jsx)(n3.Q, {
                            variant: "primary",
                            text: `${er.intl.string(er.t["9OB9hq"])} \u203A`,
                            onClick: (e) => s(e, u.id),
                        }),
                    },
                    "view-all",
                ),
            ),
        0 === r.length && (r = [(0, a.jsx)(p.y, {}, "spinner")]),
        (0, a.jsx)("div", { className: t6.DZ, children: r })
    );
}
var t9 = t(81466),
    se = t(508654),
    sn = t(327241);
let st = { top: 8, bottom: 8, left: -4, right: -4 };
function ss(e) {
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
            offset: st,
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
                    (0, a.jsx)(U.D, {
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
                    (0, a.jsx)(K.ChevronSmallRightIcon, { className: ed.ai, size: "xxs" }),
                    (0, a.jsxs)("div", {
                        className: ed.yP,
                        children: [
                            (0, a.jsx)(E.D, {
                                variant: "body-md/semibold",
                                color: "text-default",
                                className: ed.lz,
                                children: (0, a.jsxs)(U.D, {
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
                                                      color: S.A.colors.BACKGROUND_FEEDBACK_NOTIFICATION.css,
                                                  }),
                                              })
                                            : null,
                                    ],
                                }),
                            }),
                            (0, a.jsx)(y.E, {
                                color: "text-default",
                                variant: "body-xs/normal",
                                children: (0, a.jsx)(U.D, {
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
var sl = t(82732);
function sa(e) {
    let { channel: n, deleteChannel: s, toggle: l, onJump: r, getNumUnreadChannels: d } = e,
        { guildId: o } = n,
        u = (0, j.bG)([et.A], () => et.A.getGuild(o), [o]),
        h = (0, se.Ay)(o),
        m = i.useMemo(
            () =>
                h
                    .filter(
                        (e) =>
                            nW.default.compare(e.id, n.oldestReadMessageId) > 0 &&
                            0 >= nW.default.compare(e.id, n.newestUnreadMessageId),
                    )
                    .sort((e, n) => nW.default.compare(e.id, n.id)),
            [h, n.oldestReadMessageId, n.newestUnreadMessageId],
        );
    if (
        (i.useEffect(() => {
            null == u ||
                n.collapsed ||
                0 !== m.length ||
                ((0, nM.hK)(o, tV.P.GUILD_EVENT, n.newestUnreadMessageId), s(n.channelId));
        }),
        null == u)
    )
        return null;
    function g() {
        (l(n),
            (0, nb.zV)(ek.HAw.INBOX_CHANNEL_COLLAPSED, {
                channel_id: n.channelId,
                guild_id: o,
                num_unread_channels_remaining: d() ?? 0,
                is_now_collapsed: !n.collapsed,
            }));
    }
    return (0, a.jsx)("div", {
        className: eV.aP,
        children: (0, a.jsx)(c.F, {
            component: (0, a.jsxs)(ss, {
                guild: u,
                name: er.intl.string(er.t.tlopTM),
                Icon: t9.CalendarIcon,
                onClick: function (e) {
                    ((0, nu.mM)(async () => {
                        let { default: e } = await Promise.all([
                            t.e(694303),
                            t.e(256373),
                            t.e(975076),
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
                    (0, a.jsx)(M.e, { size: "sm", className: ed.GC, children: (0, a.jsx)(nP, { ...e }) }),
                    (0, a.jsx)(nT, { collapsed: n.collapsed, onClick: g }),
                ],
            }),
            children: (0, a.jsx)(nG, {
                collapsed: n.collapsed,
                children: (0, a.jsx)("div", {
                    className: sl.k,
                    children: m.map((e) => (0, a.jsx)(sn.A, { className: sl.f, guildEvent: e, truncate: !0 }, e.id)),
                }),
            }),
        }),
    });
}
let si = "Inbox",
    sr = i.memo(function (e) {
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
        let { opacity: c, size: u } = (0, nE.z)(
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
        return (0, a.jsx)(nS.animated.div, {
            ref: s,
            style: h,
            "data-unread-channel-id": n.channelId,
            children: (0, a.jsx)(sd, { ...e }),
        });
    }),
    sd = i.memo(function (e) {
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
                    ((0, nM.I_)(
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
        if ("guild-events" === n.type) return (0, a.jsx)(sa, { ...e, channel: n });
        if (null == r) return null;
        function d(e, s) {
            if ("forum" === n.type) (0, ex.n4)(n.channelId, n.guildId, si, () => t(e));
            else {
                let l = s ?? n.oldestUnreadMessageId;
                (k.A.trackJump(n.channelId, l, si), null != r && (0, nR.Vy)(r, l), t(e));
            }
        }
        function o() {
            (l(n),
                (0, nb.zV)(ek.HAw.INBOX_CHANNEL_COLLAPSED, {
                    channel_id: n.channelId,
                    guild_id: n.guildId,
                    num_unread_channels_remaining: e.getNumUnreadChannels() ?? 0,
                    is_now_collapsed: !n.collapsed,
                }));
        }
        return (0, a.jsx)("div", {
            className: eV.aP,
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
                            children: [(0, a.jsx)(nz, { channel: r }), (0, a.jsx)(nP, { ...e })],
                        }),
                        "nsfw" !== n.type
                            ? (0, a.jsx)(nT, { collapsed: n.collapsed, onClick: o })
                            : (0, a.jsx)("div", { className: ed.Pt }),
                    ],
                }),
                children: (0, a.jsx)(nG, {
                    collapsed: n.collapsed,
                    children:
                        "messages" === n.type
                            ? (0, a.jsx)(t4, { channel: n, channelRecord: r, gotoChannel: d })
                            : "forum" === n.type
                              ? (0, a.jsx)(nQ, { channel: n, channelRecord: r, deleteChannel: s })
                              : null,
                }),
            }),
        });
    });
var so = t(171664),
    sc = t(173615);
function su(e) {
    var n, t, s, l, r, d;
    let { onJump: o, showTutorial: c, setSeenTutorial: u, closePopout: h } = e,
        g = i.useRef(null),
        A = (0, O.A)("unreads", g);
    ((0, ex.xN)(g), (0, ex.yW)("Inbox"));
    let [x, I] = (function (e) {
            let [n, t] = i.useState(() => new t$(tQ(), e)),
                [s, l] = i.useState(!1),
                a = i.useRef(Date.now()),
                [r, d] = i.useState(() => tQ());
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
                        i = tQ();
                    0 === i.channels.length || n - a.current < 10 * ey.A.Millis.SECOND
                        ? l(!0)
                        : ((a.current = Date.now()), t(new t$(i, e)));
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
                    () => (tz.A.addChangeListener(n.reloadMessages), () => tz.A.removeChangeListener(n.reloadMessages)),
                    [n.reloadMessages],
                ),
                i.useEffect(
                    () => (
                        tX.Ay.addChangeListener(n.removeChannelsHiddenBySettings),
                        () => tX.Ay.removeChangeListener(n.removeChannelsHiddenBySettings)
                    ),
                    [n],
                ),
                i.useEffect(
                    () => (
                        tw.A.addChangeListener(n.removeChannelsHiddenBySettings),
                        () => tw.A.removeChangeListener(n.removeChannelsHiddenBySettings)
                    ),
                    [n],
                ),
                i.useEffect(
                    () => (
                        nY.A.addChangeListener(n.handleActiveThreadsStoreChange),
                        () => nY.A.removeChangeListener(n.handleActiveThreadsStoreChange)
                    ),
                    [n],
                ),
                [r, n]
            );
        })(g),
        { loadState: y, channels: N } = x,
        { maybeLoadMore: C } = I,
        S = (0, j.bG)([ng.Ay], () => ng.Ay.messageGroupSpacing);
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
            nA._.subscribe(ek.jej.MARK_TOP_INBOX_CHANNEL_READ, e),
            () => {
                nA._.unsubscribe(ek.jej.MARK_TOP_INBOX_CHANNEL_READ, e);
            }
        );
    }, [r, l.channels]),
    (d = I),
    i.useEffect(() => {
        function e(e) {
            if ((0, nu.ue)()) return;
            let n = (0, nc.BF)(e)?.activeElement;
            (0, nc.Cw)(n) ||
                (((0, nx.cX)() || (0, nx.Sn)() ? e.metaKey : e.ctrlKey) &&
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
            nh.h.subscribe("CONNECTION_OPEN", h),
            () => {
                nh.h.unsubscribe("CONNECTION_OPEN", h);
            }
        ),
        [h],
    ),
    (0, nm.Ay)(
        () => (
            nA._.subscribe(ek.jej.INBOX_MARK_ALL_UNREADS_READ, I.markAllRead),
            () => {
                nA._.unsubscribe(ek.jej.INBOX_MARK_ALL_UNREADS_READ, I.markAllRead);
            }
        ),
    ),
    0 === N.length)
        ? (0, a.jsx)(nI, {
              Icon: eQ.InboxIcon,
              header: er.intl.string(er.t["6XMM+D"]),
              tip: no().os?.family === "OS X" ? er.intl.string(er.t.w9uDOW) : er.intl.string(er.t.BiUJC6),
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
                          onScroll: y === tY.Done ? void 0 : C,
                          className: m()(eV.XG, `group-spacing-${S}`),
                          children: [
                              c ? (0, a.jsx)(sh, { setSeenTutorial: u }) : null,
                              (function (e, n, t) {
                                  let {
                                          markChannelRead: s,
                                          markGuildRead: l,
                                          deleteChannel: i,
                                          toggle: r,
                                          getNumUnreadChannels: d,
                                      } = n,
                                      o = null;
                                  return nX().flatMap(e, (e) => {
                                      let n = e.sortOrder !== o;
                                      o = e.sortOrder;
                                      let c = [];
                                      return (
                                          n &&
                                              (e.hasLoadedAnything && e.sortOrder === tJ.ReallyOldChannel
                                                  ? c.push(
                                                        (0, a.jsx)(
                                                            n6.A,
                                                            {
                                                                className: so.y,
                                                                contentClassName: so.$,
                                                                children: er.intl.string(er.t.roBMzj),
                                                            },
                                                            "old-divider",
                                                        ),
                                                    )
                                                  : e.hasLoadedAnything &&
                                                    e.sortOrder === tJ.NoNotifications &&
                                                    c.push(
                                                        (0, a.jsx)(
                                                            n6.A,
                                                            {
                                                                className: so.y,
                                                                contentClassName: so.$,
                                                                children: er.intl.string(er.t["2Ys7nu"]),
                                                            },
                                                            "disabled-divider",
                                                        ),
                                                    )),
                                          c.push(
                                              (0, a.jsx)(
                                                  sr,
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
                              y === tY.Done ? null : (0, a.jsx)(p.y, { className: sc.u1 }),
                          ],
                      });
                  },
              }),
          });
}
function sh(e) {
    let { setSeenTutorial: n } = e;
    return (0, a.jsxs)("div", {
        className: sc.d$,
        children: [
            (0, a.jsx)("div", {
                className: sc.cm,
                children: (0, a.jsx)(eQ.InboxIcon, { size: "md", color: "currentColor" }),
            }),
            (0, a.jsxs)("div", {
                children: [
                    (0, a.jsx)(E.D, {
                        className: sc.__invalid_tutorialHeader,
                        variant: "heading-sm/semibold",
                        children: er.intl.string(er.t.vZPktJ),
                    }),
                    (0, a.jsx)(y.E, {
                        color: "text-default",
                        variant: "body-sm/normal",
                        children: er.intl.string(er.t.vWkIII),
                    }),
                    (0, a.jsx)("div", {
                        "data-button-hoisted-classname-wrapper": !0,
                        className: sc.dh,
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
function sm() {
    return (0, a.jsx)(nI, {
        Icon: eQ.InboxIcon,
        disableStars: !0,
        header: er.intl.string(er.t["KG/ynf"]),
        tip: er.intl.string(er.t.cvcKzX),
    });
}
function sg() {
    return (0, a.jsx)(nN, { onClick: () => nA._.dispatch(ek.jej.INBOX_MARK_ALL_UNREADS_READ) });
}
var sA = t(113164);
function sx(e) {
    let { tab: n, setTab: t, closePopout: s } = e,
        l = (0, eq.bG)([ev.A], () => ev.A.getOverdueMessageReminderCount());
    return (0, a.jsxs)("div", {
        className: sA.wx,
        children: [
            (0, a.jsxs)("div", {
                className: sA.qd,
                children: [
                    (0, a.jsx)(eQ.InboxIcon, { size: "md", color: "currentColor", className: sA.yH }),
                    (0, a.jsx)(E.D, {
                        className: sA.Hi,
                        variant: "body-lg/semibold",
                        color: "interactive-text-active",
                        children: er.intl.string(er.t.GSmTKJ),
                    }),
                    (0, a.jsxs)(e0.s, {
                        className: sA.ne,
                        onClick: (e) => e.stopPropagation(),
                        focusProps: { enabled: !1 },
                        "aria-label": er.intl.string(er.t["8k+6QY"]),
                        children: [(0, a.jsx)(sf, { tab: n }), (0, a.jsx)(e4, { closePopout: s })],
                    }),
                ],
            }),
            (0, a.jsx)("div", {
                className: sA.YF,
                children: (0, a.jsxs)(e1.V, {
                    selectedItem: n,
                    type: "top",
                    look: "brand",
                    onItemSelect: t,
                    className: sA.$H,
                    children: [
                        (0, a.jsx)(e1.V.Item, {
                            id: d.Y2.UNREADS,
                            "aria-label": er.intl.string(er.t.sRUdB8),
                            className: sA.Mf,
                            children: (0, a.jsx)("span", { className: sA.Gn, children: er.intl.string(er.t.sRUdB8) }),
                        }),
                        (0, a.jsx)(e1.V.Item, {
                            "aria-label": er.intl.string(er.t.GRZF96),
                            id: d.Y2.MENTIONS,
                            className: sA.Mf,
                            children: (0, a.jsx)("span", { className: sA.Gn, children: er.intl.string(er.t.GRZF96) }),
                        }),
                        (0, a.jsx)(e1.V.Item, {
                            "aria-label": er.intl.string(er.t["2pAkDA"]),
                            id: d.Y2.BOOKMARKS,
                            className: sA.Mf,
                            children: (0, a.jsx)("span", {
                                className: sA.Gn,
                                children: er.intl.string(er.t["2pAkDA"]),
                            }),
                        }),
                        (0, a.jsx)(e1.V.Item, {
                            "aria-label": er.intl.string(er.t.aUXxzT),
                            id: d.Y2.REMINDERS,
                            className: sA.Mf,
                            children: (0, a.jsx)("span", {
                                className: sA.Gn,
                                children:
                                    0 === l
                                        ? er.intl.string(er.t.aUXxzT)
                                        : er.intl.formatToPlainString(er.t["5en8ya"], { count: l }),
                            }),
                        }),
                        (0, a.jsx)(e1.V.Item, {
                            "aria-label": er.intl.string(er.t.Fn6Odn),
                            id: d.Y2.SCHEDULED,
                            className: sA.Mf,
                            children: (0, a.jsx)("span", { className: sA.Gn, children: er.intl.string(er.t.Fn6Odn) }),
                        }),
                    ],
                }),
            }),
        ],
    });
}
function sf(e) {
    let { tab: n } = e;
    return n === d.Y2.UNREADS ? (0, a.jsx)(sg, {}) : n === d.Y2.MENTIONS ? (0, a.jsx)(nr, {}) : null;
}
var sj = t(935063),
    sI = t(475743),
    sy = t(517019),
    sp = t(356622);
let sv = { offset: { left: 4, right: -12 } },
    sN = "Recent Mentions";
function sC(e, n) {
    ns.A.fetchRecentMentions({
        before: n,
        limit: 25,
        guildId: null != e && na.Ay.guildFilter !== ek.KE7.ALL_SERVERS ? e.getGuildId() : null,
        roles: na.Ay.roleFilter,
        everyone: na.Ay.everyoneFilter,
    });
}
function sS(e) {
    let { onJump: n } = e,
        t = i.useRef(null),
        s = (0, O.A)("recents", t);
    ((0, ex.xN)(t), (0, ex.yW)(sN));
    let l = (0, j.bG)([en.A, nl.Ay], () => en.A.getChannel(nl.Ay.getChannelId())),
        {
            messages: r,
            hasMore: d,
            loading: o,
            guildFilter: c,
            roleFilter: u,
            everyoneFilter: h,
        } = (0, j.cf)([na.Ay], () => ({
            messages: na.Ay.getMentions(),
            hasMore: na.Ay.hasMore,
            loading: na.Ay.loading,
            guildFilter: na.Ay.guildFilter,
            roleFilter: na.Ay.roleFilter,
            everyoneFilter: na.Ay.everyoneFilter,
        })),
        m = (0, sI.Ay)(c),
        g = (0, sI.Ay)(u),
        A = (0, sI.Ay)(h);
    (i.useEffect(() => {
        na.Ay.hasLoadedEver
            ? ((null != m && c !== m) || (null != g && u !== g) || (null != A && h !== A)) && sC(l)
            : sC(l);
    }, [m, c, g, u, A, h, l]),
        (0, nm.Ay)(() => {
            r?.some(tT.$r) && (ns.A.clearMentions(), sC(l));
        }),
        (0, nm.l0)(() => {
            ns.A.truncateMentions(25);
        }));
    let x = i.useCallback(() => {
        let e = t.current?.getScrollerState();
        null != e &&
            e.scrollHeight - e.scrollTop - e.offsetHeight < 250 &&
            d &&
            !o &&
            sC(l, null != r && r.length > 0 ? r[r.length - 1].id : null);
    }, [d, o, l, r]);
    return null == r || (o && 0 === r.length)
        ? (0, a.jsx)("div", { className: eV.Lq, children: (0, a.jsx)(p.y, {}) })
        : 0 === r.length
          ? (0, a.jsx)(nI, { Icon: sj.AtIcon, header: er.intl.string(er.t.bgDz74), tip: er.intl.string(er.t.NS15vk) })
          : (0, a.jsx)(f.hD, {
                navigator: s,
                children: (0, a.jsx)(f.PR, {
                    children: (e) => {
                        let { ref: s, ...i } = e;
                        return (0, a.jsxs)(v.Ch, {
                            ref: (e) => {
                                ((t.current = e), (s.current = e?.getScrollerNode() ?? null));
                            },
                            className: eV.XG,
                            onScroll: d ? x : void 0,
                            ...i,
                            children: [
                                r.map((e) => (0, a.jsx)(sE, { message: e, onJump: n }, e.id)),
                                o
                                    ? (0, a.jsx)("div", { className: eV.Lq, children: (0, a.jsx)(p.y, {}) })
                                    : d
                                      ? (0, a.jsx)("div", {
                                            className: sp.u,
                                            children: (0, a.jsx)(N.$, {
                                                variant: "secondary",
                                                size: "sm",
                                                fullWidth: !0,
                                                text: er.intl.string(er.t.XBlaiC),
                                                onClick: () =>
                                                    sC(l, null != r && r.length > 0 ? r[r.length - 1].id : null),
                                            }),
                                        })
                                      : null,
                            ],
                        });
                    },
                }),
            });
}
function sE(e) {
    let { message: n, onJump: t } = e;
    if (null == n) return null;
    let s = en.A.getChannel(n.channel_id);
    if (null == s || (0, tb.Jm)(s) || (0, tb.$v)(s)) return null;
    let l = sy.A.didAgree(s.getGuildId()),
        i = !!(0, tb.Gc)(s) && !l;
    return (0, a.jsxs)("div", {
        className: eV.aP,
        children: [
            (0, a.jsx)(ec, {
                channel: s,
                onClick: (e) => (0, ex.gJ)(n, sN, () => t(e)),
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
                                onClick: (e) => (0, ex.gJ)(n, sN, () => t(e)),
                            }),
                        }),
                        (0, a.jsx)(I.m, {
                            text: er.intl.string(er.t.e6RscS),
                            ariaHidden: !0,
                            children: (0, a.jsx)(b.K, {
                                variant: "secondary",
                                "aria-label": er.intl.string(er.t.e6RscS),
                                size: "sm",
                                icon: nF.CheckmarkLargeIcon,
                                onClick: () => ns.A.deleteRecentMention(n.id),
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
                        className: eV.YD,
                        hideAccessories: i,
                        compact: ej.hH.getSetting(),
                        animateAvatar: !1,
                        focusProps: sv,
                        trackAnnouncementViews: !0,
                    },
                    n.id,
                ),
            }),
        ],
    });
}
var sM = t(559647),
    sb = t(285796),
    sR = t(588975),
    sL = t(403581),
    s_ = t(738188),
    sT = t(404374),
    sD = t(611371),
    sk = t(465794),
    sO = t(682901),
    sG = t(603037);
function sw(e) {
    let { text: n, isAtLimit: t, analyticsSection: s } = e;
    return (0, a.jsxs)("div", {
        className: sG.Zj,
        children: [
            t
                ? (0, a.jsx)(s_.WarningIcon, { size: "md", color: "currentColor", className: sG.QW })
                : (0, a.jsx)(sL.NitroWheelIcon, { size: "md", color: sT.k0.PREMIUM_TIER_2 }),
            (0, a.jsxs)(y.E, {
                variant: "body-xs/medium",
                color: "text-strong",
                className: sG.tD,
                children: [n, " ", (0, a.jsx)(sD.A, { className: sG.TN })],
            }),
            (0, a.jsx)(sk.A, {
                size: "sm",
                variantOverride: t ? void 0 : "primary",
                subscriptionTier: sO.pe.TIER_2,
                premiumModalAnalyticsLocation: { section: s },
            }),
        ],
    });
}
var sF = t(151282),
    sP = t(199160),
    sU = t(566908),
    sK = t(81369),
    sH = t(365809),
    sz = t(663341),
    sB = t(626891),
    sX = t(474218);
function sV() {
    return (0, a.jsx)("div", {
        className: sB.kL,
        children: (0, a.jsxs)("div", {
            className: sB.vW,
            children: [
                (0, a.jsx)("img", { src: sX.A, className: sB.Tn, alt: er.intl.string(er.t.SZVs3K) }),
                (0, a.jsx)(E.D, {
                    className: sB.wx,
                    variant: "heading-xl/semibold",
                    color: "text-default",
                    children: er.intl.string(er.t["C/j9NE"]),
                }),
                (0, a.jsx)("div", {
                    className: sB.rf,
                    children: (0, a.jsx)(y.E, {
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        children: er.intl.format(er.t.FAn5lu, {}),
                    }),
                }),
                (0, a.jsxs)("div", {
                    className: sB.qJ,
                    "aria-hidden": !0,
                    children: [
                        (0, a.jsxs)("div", {
                            className: sB.MK,
                            children: [
                                (0, a.jsx)(sJ, {
                                    icon: sK.FileUpIcon,
                                    label: er.intl.string(er.t["d3+iYs"]),
                                    highlighted: !1,
                                }),
                                (0, a.jsx)(sJ, {
                                    icon: sH.CalendarPlusIcon,
                                    label: er.intl.string(er.t["3+ii4F"]),
                                    highlighted: !0,
                                }),
                            ],
                        }),
                        (0, a.jsxs)("div", {
                            className: sB.RW,
                            children: [
                                (0, a.jsx)("div", {
                                    className: sB.$f,
                                    children: (0, a.jsx)(sz.PlusLargeIcon, {
                                        color: "currentColor",
                                        size: "custom",
                                        width: 16,
                                        height: 16,
                                    }),
                                }),
                                (0, a.jsx)(y.E, {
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
function sJ(e) {
    let { icon: n, label: t, highlighted: s } = e;
    return (0, a.jsxs)("div", {
        className: m()(sB.KT, { [sB.$Y]: s }),
        children: [
            (0, a.jsx)(n, { size: "xs", color: "currentColor" }),
            (0, a.jsx)(y.E, { variant: "body-sm/medium", color: "text-default", children: t }),
        ],
    });
}
var sY = t(970244),
    sZ = t(927578);
t(938796);
var sW = t(408018),
    s$ = t(451909),
    sq = t(205120),
    sQ = t(91624);
function s0(e) {
    let { scheduledMessage: n, channel: t, onCancel: s } = e,
        [l, r] = i.useState(() => {
            let e = ej.D_.getSetting(),
                s = (0, sU.zs)(n.createArgs),
                l = s$.Ay.unparse(s, t.id);
            return { textValue: l, richValue: (0, sW.x7)(e ? l : s) };
        }),
        d = i.useCallback((e, n, t) => {
            r({ textValue: n, richValue: t });
        }, []),
        o = n.scheduledMessageId,
        c = n.createArgs.flags,
        u = i.useCallback(
            (e, n, t) => {
                let { content: s } = t;
                return (0, sY.XM)({ scheduledMessageId: o, content: s, flags: c });
            },
            [o, c],
        ),
        h = i.useCallback(() => (0, sY.tu)(o), [o]);
    return (0, a.jsx)(sq.A, {
        channel: t,
        message: n.record,
        textValue: l.textValue,
        richValue: l.richValue,
        onCancel: s,
        onChange: d,
        onConfirmDelete: h,
        saveMessage: u,
        validateEdit: sQ.R3,
        children: s1,
    });
}
function s1(e) {
    return (0, a.jsx)(sQ.Nr, { ...e });
}
t(853297);
var s3 = t(757424);
let s2 = "Scheduled Messages",
    s6 = { offset: { left: 4, right: -12 } };
function s8(e) {
    let { onJump: n } = e;
    i.useEffect(() => {
        (0, sF.sy)();
    }, []);
    let t = (0, j.bG)([sP.A], () => sP.A.getScheduledMessagesForInbox()),
        s = (0, j.bG)([sP.A], () => sP.A.loading),
        l = (0, j.bG)([sP.A], () => sP.A.getMessagesPendingRemoval()),
        r = i.useMemo(
            () => Object.values(t).sort((e, n) => (new Date(e.sendAtTimestamp) > new Date(n.sendAtTimestamp) ? -1 : 1)),
            [t],
        ),
        { limit: d, isUpgradable: o } = (0, sU.yz)(),
        c = d > 0 && r.length >= d,
        u = i.useRef(null),
        h = (0, O.A)("scheduled-messages", u);
    return ((0, ex.xN)(u), (0, ex.yW)(s2), s)
        ? (0, a.jsx)("div", { className: eV.Lq, children: (0, a.jsx)(p.y, {}) })
        : 0 === r.length
          ? (0, a.jsx)(sV, {})
          : (0, a.jsxs)("div", {
                className: s3.MY,
                children: [
                    (0, a.jsx)(f.hD, {
                        navigator: h,
                        children: (0, a.jsx)(f.PR, {
                            children: (e) => {
                                let { ref: t, ...s } = e;
                                return (0, a.jsx)(v.Ch, {
                                    className: eV.XG,
                                    ref: (e) => {
                                        ((u.current = e), (t.current = e?.getScrollerNode() ?? null));
                                    },
                                    ...s,
                                    children: r.map((e) =>
                                        (0, a.jsx)(
                                            s5,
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
                    o ? (0, a.jsx)("div", { className: s3.fH, children: (0, a.jsx)(s7, { isAtLimit: c }) }) : null,
                ],
            });
}
function s7(e) {
    let { isAtLimit: n } = e,
        { analyticsLocations: s } = (0, w.Ay)(G.A.SCHEDULED_MESSAGES_LIST),
        l = i.useCallback(() => {
            (0, nu.mM)(async () => {
                let { default: e } = await t.e(952582).then(t.bind(t, 853861));
                return (n) => (0, a.jsx)(e, { ...n, analyticsLocations: s });
            });
        }, [s]),
        r = (0, sZ.Dd)(sO.PremiumTypes.TIER_2);
    return (0, a.jsx)(sw, {
        text: n
            ? er.intl.format(er.t["2o4lgw"], { nitroTierName: r, onClick: l, premiumMax: 25 })
            : er.intl.formatToPlainString(er.t.WfTDdG, { nitroTierName: r }),
        isAtLimit: n,
        analyticsSection: ek.JJy.SCHEDULED_MESSAGES_LIST_UPSELL,
    });
}
let s5 = i.memo(function (e) {
    let { scheduledMessage: n, channelId: t, isPendingRemoval: s, onJump: l } = e,
        r = (0, j.bG)([en.A], () => en.A.getChannel(t)),
        { isError: d, stateMessage: o } = (0, sU.Y8)(n.state),
        c = ej.hH.useSetting(),
        [u, h] = i.useState(!1),
        g = i.useCallback(() => (0, sY.tu)(n.scheduledMessageId), [n.scheduledMessageId]),
        A = i.useCallback(() => {
            (0, sY.CI)({ scheduledMessage: n });
        }, [n]);
    return null == r
        ? (0, a.jsx)(s4, { scheduledMessageId: n.scheduledMessageId })
        : (0, a.jsxs)(
              "div",
              {
                  className: eV.aP,
                  children: [
                      (0, a.jsx)(ec, {
                          itemId: `header-${n.record.id}`,
                          channel: r,
                          onClick: (e) => (0, ex.n4)(r.id, r.guild_id, s2, () => l(e)),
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
                                          icon: sM.SendMessageIcon,
                                          "aria-label": er.intl.string(er.t.JLba51),
                                          disabled: s,
                                          onClick: () => (0, sY.fK)(n.scheduledMessageId),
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
                                          icon: sb.CircleXIcon,
                                          "aria-label": er.intl.string(er.t.O3sL8F),
                                          disabled: s,
                                          onClick: g,
                                      }),
                                  }),
                              ],
                          }),
                      }),
                      s
                          ? (0, a.jsx)(p.y, { className: eV.Lq })
                          : (0, a.jsxs)(a.Fragment, {
                                children: [
                                    (0, a.jsx)(
                                        ef.A,
                                        {
                                            message: n.record,
                                            channel: r,
                                            className: n.attachmentUploads.length > 0 ? s3.Mg : eV.YD,
                                            compact: c,
                                            animateAvatar: !1,
                                            focusProps: s6,
                                            inlineEditor: u
                                                ? (0, a.jsx)(s0, {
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
                                            className: m()(s3.PI, { [s3.oE]: c }),
                                            children: [
                                                (0, a.jsx)(sR.AttachmentIcon, { size: "xs", color: "currentColor" }),
                                                (0, a.jsx)(y.E, {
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
function s4(e) {
    let { scheduledMessageId: n } = e;
    return (0, a.jsxs)("div", {
        className: m()(eV.aP, s3.Mh),
        children: [
            (0, a.jsxs)("div", {
                className: s3.WV,
                children: [
                    (0, a.jsx)("div", {
                        className: s3.V2,
                        children: (0, a.jsx)(C.CircleErrorIcon, {
                            size: "xxs",
                            color: S.A.colors.INTERACTIVE_TEXT_ACTIVE,
                        }),
                    }),
                    (0, a.jsx)(E.D, {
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
                        icon: sb.CircleXIcon,
                        "aria-label": er.intl.string(er.t.O3sL8F),
                        onClick: () => (0, sY.tu)(n),
                    }),
                }),
            }),
        ],
    });
}
var s9 = t(211550);
function le(e) {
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
            className: s9.k,
            children: (0, a.jsx)(r.tH, {
                fallback: (0, a.jsx)(sm, {}),
                children: (0, a.jsx)(c.F, {
                    component: (0, a.jsx)(sx, { tab: t, setTab: s, closePopout: l }),
                    children:
                        t === d.Y2.MENTIONS
                            ? (0, a.jsx)(sS, { onJump: i })
                            : t === d.Y2.BOOKMARKS
                              ? (0, a.jsx)(eZ, { closePopout: l, type: u.Yf.BOOKMARK }, "bookmarks")
                              : t === d.Y2.REMINDERS
                                ? (0, a.jsx)(eZ, { closePopout: l, type: u.Yf.REMINDER }, "reminders")
                                : t === d.Y2.SCHEDULED
                                  ? (0, a.jsx)(s8, { onJump: i })
                                  : (0, a.jsx)(su, { onJump: i, showTutorial: h, setSeenTutorial: m, closePopout: l }),
                }),
            }),
        }),
    });
}
