var l = n(284009),
    i = n.n(l),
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
    I = n(505527),
    p = n(9842),
    E = n(46653),
    m = n(734057),
    v = n(31717),
    w = n(834942),
    R = n(596344),
    T = n(522602),
    P = n(491037),
    y = n(335759),
    L = n(862780),
    O = n(951727),
    b = n(652215),
    x = n(792996);
function D(e, t) {
    let n = [...t],
        l = 0,
        i = 0;
    for (let t of n) {
        let n = e?.find((e) => e.answer_id === parseInt(t))?.poll_media;
        (n?.text != null && (l += 1), n?.emoji != null && (i += 1));
    }
    return { analyticsSelectedAnswerIds: n, selectedTextAnswersCount: l, selectedEmojiAnswersCount: i };
}
function U(e) {
    let { guildId: t, title: n, body: l } = e;
    c.A.show({
        title: n,
        body: l,
        confirmText: x.intl.string(x.t["9VLmlZ"]),
        cancelText: x.intl.string(x.t["2m+Sqk"]),
        onConfirm: () => {
            _.A.joinGuild(t, { source: b.Q4z.POLL_ALERT }).catch(h._);
        },
    });
}
function N(e) {
    let { channelId: t, messageId: n, answerId: l } = e,
        i = m.A.getChannel(t);
    if (null == i) return;
    if (A.A.isLurking(i.guild_id))
        return void U({ guildId: i.guild_id, title: x.intl.string(x.t["7LpysO"]), body: x.intl.string(x.t["5sHHoy"]) });
    let r = R.A.getMessage(t, n);
    if (null == r || null == r.poll || 0 === r.poll.answers.length) return;
    let s = l ?? String(r.poll.answers[0].answer_id);
    P.W({ message: r, initialAnswerId: s });
}
function B(e) {
    let { channelId: t, messageId: n, isEditing: l } = e;
    (0, L.A2)(t, n, (e) => ({
        channelId: t,
        selectedAnswerIds: new Set(),
        submitting: !1,
        editing: l,
        showResults: e?.showResults ?? !1,
    }));
}
function M(e) {
    let { channelId: t, messageId: n } = e,
        l = R.A.getMessage(t, n);
    return null == l ? [] : l.reactions.flatMap((e) => (!0 === e.me_vote ? e.emoji.name : []));
}
async function j(e) {
    let { channelId: t, messageId: n, answerIds: l } = e,
        i = M({ channelId: t, messageId: n }),
        r = s().difference(i, l),
        a = s().difference(l, i),
        u = E.default.getId(),
        c = [
            ...r.map((e) => ({ type: "MESSAGE_REACTION_REMOVE", id: e })),
            ...a.map((e) => ({ type: "MESSAGE_REACTION_ADD", id: e })),
        ],
        _ = o.Ay.Emitter.batched(() => {
            let e;
            for (let { id: l, type: i } of c)
                e = d.h.dispatch({
                    type: i,
                    channelId: t,
                    messageId: n,
                    emoji: { id: l, name: l },
                    userId: u,
                    optimistic: !0,
                    reactionType: I.v6.VOTE,
                });
            return e;
        });
    null != _ && (await _);
}
async function G(e) {
    let { channelId: t, messageId: n } = e,
        l = m.A.getChannel(t);
    if (null == l) return;
    if (A.A.isLurking(l.guild_id))
        return void U({ guildId: l.guild_id, title: x.intl.string(x.t.Qic1FD), body: x.intl.string(x.t["5sHHoy"]) });
    if (!w.A.canChatInGuild(l.guild_id))
        return void c.A.show({ title: x.intl.string(x.t.p245wu), body: x.intl.string(x.t["U/uodt"]) });
    let r = (0, L.xt)(t, n);
    i()(null != r, "Must not be able to vote without existing state!");
    let s = M({ channelId: t, messageId: n });
    try {
        let e = [...r.selectedAnswerIds.values()];
        ((0, L.A2)(
            t,
            n,
            (e) => (
                i()(null != e, "Must not be able to vote without existing state!"),
                { ...e, submitting: !0, editing: !1 }
            ),
        ),
            await j({ channelId: t, messageId: n, answerIds: e }),
            await y.Q({ channelId: t, messageId: n, answerIds: e }),
            (0, L.A2)(t, n, () => void 0),
            u.O.announce(0 === e.length ? x.intl.string(x.t["xcvy+3"]) : x.intl.string(x.t.o20GSo)));
    } catch (e) {
        (c.A.show({
            title: x.intl.string(x.t.iufib1),
            body: e.getAnyErrorMessage?.() ?? e.message ?? x.intl.string(x.t.eAn6z2),
        }),
            await j({ channelId: t, messageId: n, answerIds: s }),
            (0, L.A2)(t, n, (e) => {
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
                        channelId: l,
                        messageId: r,
                        message: s,
                    } = (function (e) {
                        let { channelId: t, messageId: n } = e,
                            l = R.A.getMessage(t, n);
                        if (null != l) return { message: l, channelId: t, messageId: n };
                        let r = p.A.getMessage(t, n);
                        if (null != r.message) return { channelId: t, messageId: n, message: r.message };
                        throw (i()(null != l, "Tapped on a non-existent poll message"), Error());
                    })(n),
                    { tapShouldOpenVotersModal: a } = (0, O.j8)(s) ?? {};
                if (!0 === a) return void N({ channelId: l, messageId: r, answerId: t });
                let o = s.poll?.allow_multiselect;
                (0, L.A2)(l, r, (e) => {
                    if (null == e) {
                        let e = new Set([t]),
                            {
                                analyticsSelectedAnswerIds: n,
                                selectedTextAnswersCount: i,
                                selectedEmojiAnswersCount: a,
                            } = D(s.poll?.answers, e);
                        return (
                            g.Ay.trackWithMetadata(b.HAw.POLL_VOTE_SELECTED, {
                                channel_id: l,
                                message_id: r,
                                selected_answer_ids: n,
                                selected_text_answers_count: i,
                                selected_emoji_answers_count: a,
                            }),
                            { channelId: l, selectedAnswerIds: e, submitting: !1, editing: !1, showResults: !1 }
                        );
                    }
                    let n = { ...e },
                        i = new Set(n.selectedAnswerIds);
                    if (((n.selectedAnswerIds = i), i.has(t))) i.delete(t);
                    else {
                        if (!o) for (let e of i) i.delete(e);
                        i.add(t);
                    }
                    let {
                        analyticsSelectedAnswerIds: a,
                        selectedTextAnswersCount: u,
                        selectedEmojiAnswersCount: d,
                    } = D(s.poll?.answers, i);
                    return (
                        g.Ay.trackWithMetadata(b.HAw.POLL_VOTE_SELECTED, {
                            channel_id: l,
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
            handleUpdateVoteEditingState: B,
            handlePollActionTapped: async function (e) {
                let { channelId: t, messageId: n, type: l } = e;
                switch (l) {
                    case "submit":
                        await G({ channelId: t, messageId: n });
                        break;
                    case "remove":
                        await (async function (e) {
                            let { channelId: t, messageId: n } = e,
                                l = m.A.getChannel(t);
                            if (null != l)
                                return A.A.isLurking(l.guild_id)
                                    ? void U({
                                          guildId: l.guild_id,
                                          title: x.intl.string(x.t.B9QnBp),
                                          body: x.intl.string(x.t.BVZCTn),
                                      })
                                    : ((0, L.A2)(t, n, (e) => ({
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
                        B({ channelId: t, messageId: n, isEditing: !1 });
                        break;
                    case "showVotes":
                        !(function (e) {
                            let { channelId: t, messageId: n } = e;
                            (0, L.A2)(t, n, (e) => {
                                let l = null == e || !e.showResults,
                                    i = R.A.getMessage(t, n),
                                    r =
                                        null != i
                                            ? i.reactions.reduce((e, t) => e + (t.count_details?.vote ?? 0), 0)
                                            : 0;
                                return (
                                    g.Ay.trackWithMetadata(b.HAw.POLL_SHOW_RESULTS_CLICKED, {
                                        channel_id: t,
                                        message_id: n,
                                        show_results: l,
                                        votes_count: r,
                                    }),
                                    {
                                        channelId: t,
                                        selectedAnswerIds: new Set(),
                                        submitting: e?.submitting ?? !1,
                                        editing: e?.submitting ?? !1,
                                        showResults: l,
                                    }
                                );
                            });
                        })({ channelId: t, messageId: n });
                        break;
                    case "showVoterDetails":
                        N({ channelId: t, messageId: n });
                        break;
                    default:
                        i()(!1, `Unknown poll action type: ${l}`);
                }
            },
            createPoll: async function (e) {
                let {
                        channel: t,
                        question: n,
                        answers: l,
                        allowMultiSelect: i,
                        duration: r,
                        layout: s,
                        onClose: o,
                        scheduledTimestamp: u,
                    } = e,
                    d = T.A.getUploads(t.id, v.C.Poll),
                    c = l.map((e) => {
                        let t = d?.findIndex((t) => t.id === e.localCreationAnswerId),
                            n = { attachment_ids: -1 !== t ? [`${t}`] : void 0 };
                        s === a.Z.DEFAULT && (n.text = e.text?.trim());
                        let l = e.image?.emoji;
                        return (
                            null != l &&
                                (null != l.id
                                    ? (n.emoji = { id: l.id, name: "" })
                                    : null != l.optionallyDiverseSequence &&
                                      (n.emoji = { name: l.optionallyDiverseSequence })),
                            { poll_media: n }
                        );
                    }),
                    _ = { question: { text: n.trim() }, answers: c, allow_multiselect: i, duration: r, layout_type: s };
                try {
                    (await f.A.sendPollMessage(t.id, _, {
                        attachmentsToUpload: d,
                        scheduledTimestamp: u,
                        onAttachmentUploadError: (e, n, l) => {
                            (0, C.k)({ file: e, guildId: t.getGuildId(), analyticsLocations: [], code: n, reason: l });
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
                (await c.A.confirm({ title: x.intl.string(x.t["+rfkTK"]), body: x.intl.string(x.t.H2I1gL) })) &&
                    (await y.w({ channelId: t, messageId: n }));
            },
        },
        e: N,
    },
);
