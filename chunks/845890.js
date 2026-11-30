(a(323874), a(14289), a(35956), a(323889));
var i = a(620632),
    d = a(73153),
    r = a(181658),
    _ = a(157695);
a(314329);
var n = a(196979);
a(107195);
var s = a(881615),
    l = a(903063),
    c = a(626584);
a(544180);
var o = a(927813),
    E = a(265704),
    S = a(122760),
    u = a(506988),
    h = a(479442),
    p = a(881609),
    T = a(710969),
    A = a(221596),
    y = a(652215);
let C = 15 * o.A.Millis.SECOND,
    f = new c.A("BountyActionCreators");
a.d(
    t,
    {},
    {
        Hq: async function (e, t) {
            if (!E.A.isClaimingBountyReward(e)) {
                d.h.dispatch({ type: "BOUNTIES_CLAIM_REWARD_BEGIN", bountyId: e });
                try {
                    let a = await (0, l.Ht)(),
                        r = (0, s.sN)(),
                        _ = (0, T.L4)(t, e),
                        n = (0, T.Gp)(t, void 0, e);
                    (await i.Bo.post({
                        url: y.Rsh.QUESTS_CREATIVES_CLAIM_REWARD(e),
                        body: {
                            decision_metadata_sealed: null != _ ? _ : null,
                            traffic_metadata_sealed: null != n ? n : null,
                            client_ad_session_id: r.uuid,
                            client_heartbeat_session_id: a?.uuid,
                        },
                        rejectWithError: !1,
                    }),
                        d.h.dispatch({ type: "BOUNTIES_CLAIM_REWARD_SUCCESS", bountyId: e }));
                } catch (a) {
                    let t = new r.A(a);
                    throw (d.h.dispatch({ type: "BOUNTIES_CLAIM_REWARD_FAILURE", bountyId: e, error: t }), t);
                }
            }
        },
        Xo: async function (e, t) {
            let a,
                { adCreativeId: _, adCreativeType: n } = e;
            if (!(0, T.vy)(t) || S.A.isDismissingContent(_)) return;
            d.h.dispatch({ type: "AD_CONTENT_DISMISS_BEGIN", adCreativeType: n, adCreativeId: _ });
            let s = !1;
            try {
                let e = (0, T.L4)(t, _),
                    r = (0, T.Gp)(t, void 0, _),
                    l = (0, T.HN)(t),
                    c = {
                        decision_metadata_sealed: null != e ? e : null,
                        traffic_metadata_sealed: null != r ? r : null,
                        placement: null != l ? l : null,
                        ad_creative_type: n,
                    };
                a = { decisionData: {}, metadataSealed: null, trafficMetadataSealed: null };
                try {
                    let e = (0, T.Kc)(_, t);
                    ((a.decisionData = { ...e }),
                        e !== A.K3 &&
                            ((a.metadataSealed = c.decision_metadata_sealed),
                            (a.trafficMetadataSealed = c.traffic_metadata_sealed)));
                } catch {}
                (await i.Bo.post({ url: y.Rsh.QUESTS_CREATIVES_DISMISS(_), body: c, rejectWithError: !1 }),
                    (s = !0),
                    d.h.dispatch({ type: "AD_CONTENT_DISMISS_SUCCESS", adCreativeId: _ }));
            } catch (i) {
                let e = new r.A(i);
                if ((d.h.dispatch({ type: "AD_CONTENT_DISMISS_FAILURE", adCreativeId: _, error: e }), !s && null != a))
                    try {
                        (0, p.j)(_, n, t, a)(e);
                    } catch {
                        try {
                            f.error("Failed to dismiss ad content", e, { ad_content_id: _, content_id: t });
                        } catch {}
                    }
            }
        },
        hh: async function (e, t) {
            let a = Date.now() + C;
            for (; _.A.isFetchingAdToDeliverByPlacement(t) && Date.now() < a;)
                await new Promise((e) => {
                    let i = !1,
                        d = setTimeout(() => {
                            ((i = !0), e());
                        }, a - Date.now());
                    _.A.addConditionalChangeListener(
                        () => !i && (!!_.A.isFetchingAdToDeliverByPlacement(t) || (clearTimeout(d), e(), !1)),
                    );
                });
            if (t === u.p9.DESKTOP_ACCOUNT_PANEL_AREA && !h.w.getConfig({ location: A.rE.BOUNTY_PREVIEW_LINK }).enabled)
                return null;
            let s = Date.now();
            d.h.dispatch({ type: "QUESTS_FETCH_QUEST_TO_DELIVER_BEGIN", placement: t });
            try {
                let a = new URLSearchParams([
                        ["ad_creative_ids", e],
                        ["placement", String(t)],
                    ]),
                    _ = await i.Bo.get({
                        url: `${y.Rsh.QUESTS_CREATIVE_PREVIEW}?${a.toString()}`,
                        rejectWithError: !1,
                    }),
                    l = _.body,
                    c = l.decisions?.[0] ?? null,
                    o = c?.creative ?? null,
                    E = (0, n.Y)(o);
                if (null == E)
                    return (
                        f.error("Creative preview returned no renderable creative", {
                            adCreativeId: e,
                            creativeType: o?.creative_type,
                        }),
                        d.h.dispatch({
                            type: "QUESTS_FETCH_QUEST_TO_DELIVER_FAILURE",
                            placement: t,
                            error: new r.A({ status: _.status, body: _.body }),
                        }),
                        null
                    );
                return (
                    d.h.dispatch({
                        type: "QUESTS_FETCH_QUEST_TO_DELIVER_SUCCESS",
                        creative: E,
                        adDecisionData: {
                            ad_id: c?.ad_identifiers?.ad_id,
                            adset_id: c?.ad_identifiers?.adset_id,
                            ad_set_id: c?.ad_identifiers?.ad_set_id,
                            campaign_id: c?.ad_identifiers?.campaign_id,
                            creative_id: c?.ad_identifiers?.creative_id,
                            creative_type: c?.ad_identifiers?.creative_type,
                            decision_id: l.request_id,
                            is_targeted: c?.ad_identifiers != null,
                        },
                        adContext: c?.ad_context,
                        metadataSealed: c?.metadata_sealed,
                        trafficMetadataSealed: c?.traffic_metadata_sealed,
                        provenanceMetadataSealed: c?.provenance_metadata_sealed,
                        responseTtlSeconds: 300,
                        placement: t,
                        fetchedAt: s,
                    }),
                    E
                );
            } catch (a) {
                return (
                    f.error("Failed to fetch dock creative preview for adCreativeId", {
                        error: a,
                        adCreativeId: e,
                        status: a?.status,
                    }),
                    d.h.dispatch({ type: "QUESTS_FETCH_QUEST_TO_DELIVER_FAILURE", placement: t, error: new r.A(a) }),
                    null
                );
            }
        },
    },
);
