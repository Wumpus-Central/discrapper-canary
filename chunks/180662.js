var i = n(284009),
    l = n.n(i),
    r = n(435558),
    s = n.n(r),
    a = n(744593),
    o = n(855986),
    u = n(765178),
    d = n(73153),
    c = n(157559),
    _ = n(778858),
    f = n(138399),
    S = n(627784),
    g = n(149468),
    h = n(448741),
    A = n(857071),
    C = n(458914),
    E = n(505527),
    m = n(9842),
    I = n(46653),
    v = n(734057),
    p = n(31717),
    w = n(834942),
    R = n(596344),
    T = n(522602),
    P = n(491037),
    L = n(335759),
    O = n(862780),
    b = n(951727),
    x = n(652215),
    y = n(146587);
function D(e, t) {
    let n = [...t],
        i = 0,
        l = 0;
    for (let t of n) {
        let n = e?.find((e) => e.answer_id === parseInt(t))?.poll_media;
        (n?.text != null && (i += 1), n?.emoji != null && (l += 1));
    }
    return { analyticsSelectedAnswerIds: n, selectedTextAnswersCount: i, selectedEmojiAnswersCount: l };
}
function U(e) {
    let { guildId: t, title: n, body: i } = e;
    c.A.show({
        title: n,
        body: i,
        confirmText: y.intl.string(y.t["9VLmlZ"]),
        cancelText: y.intl.string(y.t["2m+Sqk"]),
        onConfirm: () => {
            _.A.joinGuild(t, { source: x.Q4z.POLL_ALERT }).catch(h._);
        },
    });
}
function N(e) {
    let { channelId: t, messageId: n, answerId: i } = e,
        l = v.A.getChannel(t);
    if (null == l) return;
    if (A.A.isLurking(l.guild_id))
        return void U({ guildId: l.guild_id, title: y.intl.string(y.t["7LpysO"]), body: y.intl.string(y.t["5sHHoy"]) });
    let r = R.A.getMessage(t, n);
    if (null == r || null == r.poll || 0 === r.poll.answers.length) return;
    let s = i ?? String(r.poll.answers[0].answer_id);
    P.W({ message: r, initialAnswerId: s });
}
function j(e) {
    let { channelId: t, messageId: n, isEditing: i } = e;
    (0, O.A2)(t, n, (e) => ({
        channelId: t,
        selectedAnswerIds: new Set(),
        submitting: !1,
        editing: i,
        showResults: e?.showResults ?? !1,
    }));
}
function M(e) {
    let { channelId: t, messageId: n } = e,
        i = R.A.getMessage(t, n);
    return null == i ? [] : i.reactions.flatMap((e) => (!0 === e.me_vote ? e.emoji.name : []));
}
async function B(e) {
    let { channelId: t, messageId: n, answerIds: i } = e,
        l = M({ channelId: t, messageId: n }),
        r = s().difference(l, i),
        a = s().difference(i, l),
        u = I.default.getId(),
        c = [
            ...r.map((e) => ({ type: "MESSAGE_REACTION_REMOVE", id: e })),
            ...a.map((e) => ({ type: "MESSAGE_REACTION_ADD", id: e })),
        ],
        _ = o.Ay.Emitter.batched(() => {
            let e;
            for (let { id: i, type: l } of c)
                e = d.h.dispatch({
                    type: l,
                    channelId: t,
                    messageId: n,
                    emoji: { id: i, name: i },
                    userId: u,
                    optimistic: !0,
                    reactionType: E.v6.VOTE,
                });
            return e;
        });
    null != _ && (await _);
}
async function G(e) {
    let { channelId: t, messageId: n } = e,
        i = v.A.getChannel(t);
    if (null == i) return;
    if (A.A.isLurking(i.guild_id))
        return void U({ guildId: i.guild_id, title: y.intl.string(y.t.Qic1FD), body: y.intl.string(y.t["5sHHoy"]) });
    if (!w.A.canChatInGuild(i.guild_id))
        return void c.A.show({ title: y.intl.string(y.t.p245wu), body: y.intl.string(y.t["U/uodt"]) });
    let r = (0, O.xt)(t, n);
    l()(null != r, "Must not be able to vote without existing state!");
    let s = M({ channelId: t, messageId: n });
    try {
        let e = [...r.selectedAnswerIds.values()];
        ((0, O.A2)(
            t,
            n,
            (e) => (
                l()(null != e, "Must not be able to vote without existing state!"),
                { ...e, submitting: !0, editing: !1 }
            ),
        ),
            await B({ channelId: t, messageId: n, answerIds: e }),
            await L.Q({ channelId: t, messageId: n, answerIds: e }),
            (0, O.A2)(t, n, () => void 0),
            u.O.announce(0 === e.length ? y.intl.string(y.t["xcvy+3"]) : y.intl.string(y.t.o20GSo)));
    } catch (e) {
        (c.A.show({
            title: y.intl.string(y.t.iufib1),
            body: e.getAnyErrorMessage?.() ?? e.message ?? y.intl.string(y.t.eAn6z2),
        }),
            await B({ channelId: t, messageId: n, answerIds: s }),
            (0, O.A2)(t, n, (e) => {
                if (null != e) return { ...e, submitting: !1, editing: !1 };
            }));
    }
}
n.d(
    t,
    {},
    {
        A: {
            handlePollAnswerTapped: function (e) {
                let { answerId: t, ...n } = e,
                    {
                        channelId: i,
                        messageId: r,
                        message: s,
                    } = (function (e) {
                        let { channelId: t, messageId: n } = e,
                            i = R.A.getMessage(t, n);
                        if (null != i) return { message: i, channelId: t, messageId: n };
                        let r = m.A.getMessage(t, n);
                        if (null != r.message) return { channelId: t, messageId: n, message: r.message };
                        throw (l()(null != i, "Tapped on a non-existent poll message"), Error());
                    })(n),
                    { tapShouldOpenVotersModal: a } = (0, b.j8)(s) ?? {};
                if (!0 === a) return void N({ channelId: i, messageId: r, answerId: t });
                let o = s.poll?.allow_multiselect;
                (0, O.A2)(i, r, (e) => {
                    if (null == e) {
                        let e = new Set([t]),
                            {
                                analyticsSelectedAnswerIds: n,
                                selectedTextAnswersCount: l,
                                selectedEmojiAnswersCount: a,
                            } = D(s.poll?.answers, e);
                        return (
                            g.Ay.trackWithMetadata(x.HAw.POLL_VOTE_SELECTED, {
                                channel_id: i,
                                message_id: r,
                                selected_answer_ids: n,
                                selected_text_answers_count: l,
                                selected_emoji_answers_count: a,
                            }),
                            { channelId: i, selectedAnswerIds: e, submitting: !1, editing: !1, showResults: !1 }
                        );
                    }
                    let n = { ...e },
                        l = new Set(n.selectedAnswerIds);
                    if (((n.selectedAnswerIds = l), l.has(t))) l.delete(t);
                    else {
                        if (!o) for (let e of l) l.delete(e);
                        l.add(t);
                    }
                    let {
                        analyticsSelectedAnswerIds: a,
                        selectedTextAnswersCount: u,
                        selectedEmojiAnswersCount: d,
                    } = D(s.poll?.answers, l);
                    return (
                        g.Ay.trackWithMetadata(x.HAw.POLL_VOTE_SELECTED, {
                            channel_id: i,
                            message_id: r,
                            selected_answer_ids: a,
                            selected_text_answers_count: u,
                            selected_emoji_answers_count: d,
                        }),
                        n
                    );
                });
            },
            handlePollSubmitVote: G,
            handleUpdateVoteEditingState: j,
            handlePollActionTapped: async function (e) {
                let { channelId: t, messageId: n, type: i } = e;
                switch (i) {
                    case "submit":
                        await G({ channelId: t, messageId: n });
                        break;
                    case "remove":
                        await (async function (e) {
                            let { channelId: t, messageId: n } = e,
                                i = v.A.getChannel(t);
                            if (null != i)
                                return A.A.isLurking(i.guild_id)
                                    ? void U({
                                          guildId: i.guild_id,
                                          title: y.intl.string(y.t.B9QnBp),
                                          body: y.intl.string(y.t.BVZCTn),
                                      })
                                    : ((0, O.A2)(t, n, (e) => ({
                                          channelId: t,
                                          selectedAnswerIds: new Set(),
                                          submitting: !1,
                                          editing: !1,
                                          showResults: e?.showResults ?? !1,
                                      })),
                                      await G({ channelId: t, messageId: n }));
                        })({ channelId: t, messageId: n });
                        break;
                    case "cancel":
                        j({ channelId: t, messageId: n, isEditing: !1 });
                        break;
                    case "showVotes":
                        !(function (e) {
                            let { channelId: t, messageId: n } = e;
                            (0, O.A2)(t, n, (e) => {
                                let i = null == e || !e.showResults,
                                    l = R.A.getMessage(t, n),
                                    r =
                                        null != l
                                            ? l.reactions.reduce((e, t) => e + (t.count_details?.vote ?? 0), 0)
                                            : 0;
                                return (
                                    g.Ay.trackWithMetadata(x.HAw.POLL_SHOW_RESULTS_CLICKED, {
                                        channel_id: t,
                                        message_id: n,
                                        show_results: i,
                                        votes_count: r,
                                    }),
                                    {
                                        channelId: t,
                                        selectedAnswerIds: new Set(),
                                        submitting: e?.submitting ?? !1,
                                        editing: e?.submitting ?? !1,
                                        showResults: i,
                                    }
                                );
                            });
                        })({ channelId: t, messageId: n });
                        break;
                    case "showVoterDetails":
                        N({ channelId: t, messageId: n });
                        break;
                    default:
                        l()(!1, `Unknown poll action type: ${i}`);
                }
            },
            createPoll: async function (e) {
                let {
                        channel: t,
                        question: n,
                        answers: i,
                        allowMultiSelect: l,
                        duration: r,
                        layout: s,
                        onClose: o,
                        scheduledTimestamp: u,
                    } = e,
                    d = T.A.getUploads(t.id, p.C.Poll),
                    c = i.map((e) => {
                        let t = d?.findIndex((t) => t.id === e.localCreationAnswerId),
                            n = { attachment_ids: -1 !== t ? [`${t}`] : void 0 };
                        s === a.Z.DEFAULT && (n.text = e.text?.trim());
                        let i = e.image?.emoji;
                        return (
                            null != i &&
                                (null != i.id
                                    ? (n.emoji = { id: i.id, name: "" })
                                    : null != i.optionallyDiverseSequence &&
                                      (n.emoji = { name: i.optionallyDiverseSequence })),
                            { poll_media: n }
                        );
                    }),
                    _ = { question: { text: n.trim() }, answers: c, allow_multiselect: l, duration: r, layout_type: s };
                try {
                    (await f.A.sendPollMessage(t.id, _, {
                        attachmentsToUpload: d,
                        scheduledTimestamp: u,
                        onAttachmentUploadError: (e, n, i) => {
                            (0, C.k)({ file: e, guildId: t.getGuildId(), analyticsLocations: [], code: n, reason: i });
                        },
                    }),
                        o?.(u));
                } catch (e) {
                    if ("poll" === (e instanceof S.LG ? e : new S.LG(e)).getAnyErrorMessage() && null != e.text)
                        throw { ...e, body: JSON.parse(e.text) };
                    if (null != u) return;
                    throw e;
                }
            },
            endPollEarly: async function (e) {
                let { channelId: t, messageId: n } = e;
                (await c.A.confirm({ title: y.intl.string(y.t["+rfkTK"]), body: y.intl.string(y.t.H2I1gL) })) &&
                    (await L.w({ channelId: t, messageId: n }));
            },
        },
        e: N,
    },
);
