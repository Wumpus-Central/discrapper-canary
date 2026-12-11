(n(323874), n(14289), n(35956), n(323889));
var i = n(620632),
    r = n(73153),
    a = n(181658),
    s = n(157695);
n(314329);
var l = n(196979);
n(107195);
var o = n(881615),
    d = n(903063),
    c = n(626584);
n(544180);
var u = n(927813),
    _ = n(265704),
    E = n(122760),
    A = n(506988),
    f = n(479442),
    h = n(881609),
    I = n(710969),
    p = n(577090),
    m = n(652215);
let g = 15 * u.A.Millis.SECOND,
    T = new c.A("BountyActionCreators");
n.d(
    t,
    {},
    {
        Hq: async function (e, t) {
            if (!_.A.isClaimingBountyReward(e)) {
                r.h.dispatch({ type: "BOUNTIES_CLAIM_REWARD_BEGIN", bountyId: e });
                try {
                    let n = await (0, d.Ht)(),
                        a = (0, o.sN)(),
                        s = (0, I.L4)(t, e),
                        l = (0, I.Gp)(t, void 0, e);
                    (await i.Bo.post({
                        url: m.Rsh.QUESTS_CREATIVES_CLAIM_REWARD(e),
                        body: {
                            decision_metadata_sealed: null != s ? s : null,
                            traffic_metadata_sealed: null != l ? l : null,
                            client_ad_session_id: a.uuid,
                            client_heartbeat_session_id: n?.uuid,
                        },
                        rejectWithError: !1,
                    }),
                        r.h.dispatch({ type: "BOUNTIES_CLAIM_REWARD_SUCCESS", bountyId: e }));
                } catch (n) {
                    let t = new a.A(n);
                    throw (r.h.dispatch({ type: "BOUNTIES_CLAIM_REWARD_FAILURE", bountyId: e, error: t }), t);
                }
            }
        },
        Xo: async function (e, t) {
            let n,
                { adCreativeId: s, adCreativeType: l } = e;
            if (!(0, I.vy)(t) || E.A.isDismissingContent(s)) return;
            r.h.dispatch({ type: "AD_CONTENT_DISMISS_BEGIN", adCreativeType: l, adCreativeId: s });
            let o = !1;
            try {
                let e = (0, I.L4)(t, s),
                    a = (0, I.Gp)(t, void 0, s),
                    d = (0, I.HN)(t),
                    c = {
                        decision_metadata_sealed: null != e ? e : null,
                        traffic_metadata_sealed: null != a ? a : null,
                        placement: null != d ? d : null,
                        ad_creative_type: l,
                    };
                n = { decisionData: {}, metadataSealed: null, trafficMetadataSealed: null };
                try {
                    let e = (0, I.Kc)(s, t);
                    ((n.decisionData = { ...e }),
                        e !== p.K3 &&
                            ((n.metadataSealed = c.decision_metadata_sealed),
                            (n.trafficMetadataSealed = c.traffic_metadata_sealed)));
                } catch {}
                (await i.Bo.post({ url: m.Rsh.QUESTS_CREATIVES_DISMISS(s), body: c, rejectWithError: !1 }),
                    (o = !0),
                    r.h.dispatch({ type: "AD_CONTENT_DISMISS_SUCCESS", adCreativeId: s }));
            } catch (i) {
                let e = new a.A(i);
                if ((r.h.dispatch({ type: "AD_CONTENT_DISMISS_FAILURE", adCreativeId: s, error: e }), !o && null != n))
                    try {
                        (0, h.j)(s, l, t, n)(e);
                    } catch {
                        try {
                            T.error("Failed to dismiss ad content", e, { ad_content_id: s, content_id: t });
                        } catch {}
                    }
            }
        },
        hh: async function (e, t) {
            let n = Date.now() + g;
            for (; s.A.isFetchingAdToDeliverByPlacement(t) && Date.now() < n;)
                await new Promise((e) => {
                    let i = !1,
                        r = setTimeout(() => {
                            ((i = !0), e());
                        }, n - Date.now());
                    s.A.addConditionalChangeListener(
                        () => !i && (!!s.A.isFetchingAdToDeliverByPlacement(t) || (clearTimeout(r), e(), !1)),
                    );
                });
            if (t === A.p9.DESKTOP_ACCOUNT_PANEL_AREA && !f.w.getConfig({ location: p.rE.BOUNTY_PREVIEW_LINK }).enabled)
                return null;
            let o = Date.now();
            r.h.dispatch({ type: "QUESTS_FETCH_QUEST_TO_DELIVER_BEGIN", placement: t });
            try {
                let n = new URLSearchParams([
                        ["ad_creative_ids", e],
                        ["placement", String(t)],
                    ]),
                    s = await i.Bo.get({
                        url: `${m.Rsh.QUESTS_CREATIVE_PREVIEW}?${n.toString()}`,
                        rejectWithError: !1,
                    }),
                    d = s.body,
                    c = d.decisions?.[0] ?? null,
                    u = c?.creative ?? null,
                    _ = (0, l.Y)(u);
                if (null == _)
                    return (
                        T.error("Creative preview returned no renderable creative", {
                            adCreativeId: e,
                            creativeType: u?.creative_type,
                        }),
                        r.h.dispatch({
                            type: "QUESTS_FETCH_QUEST_TO_DELIVER_FAILURE",
                            placement: t,
                            error: new a.A({ status: s.status, body: s.body }),
                        }),
                        null
                    );
                return (
                    r.h.dispatch({
                        type: "QUESTS_FETCH_QUEST_TO_DELIVER_SUCCESS",
                        creative: _,
                        adDecisionData: {
                            ad_id: c?.ad_identifiers?.ad_id,
                            adset_id: c?.ad_identifiers?.adset_id,
                            ad_set_id: c?.ad_identifiers?.ad_set_id,
                            campaign_id: c?.ad_identifiers?.campaign_id,
                            creative_id: c?.ad_identifiers?.creative_id,
                            creative_type: c?.ad_identifiers?.creative_type,
                            decision_id: d.request_id,
                            is_targeted: c?.ad_identifiers != null,
                        },
                        adContext: c?.ad_context,
                        metadataSealed: c?.metadata_sealed,
                        trafficMetadataSealed: c?.traffic_metadata_sealed,
                        provenanceMetadataSealed: c?.provenance_metadata_sealed,
                        responseTtlSeconds: 300,
                        placement: t,
                        fetchedAt: o,
                    }),
                    _
                );
            } catch (n) {
                return (
                    T.error("Failed to fetch dock creative preview for adCreativeId", {
                        error: n,
                        adCreativeId: e,
                        status: n?.status,
                    }),
                    r.h.dispatch({ type: "QUESTS_FETCH_QUEST_TO_DELIVER_FAILURE", placement: t, error: new a.A(n) }),
                    null
                );
            }
        },
    },
);
