var i = a(149468),
    r = a(129230),
    n = a(527926),
    s = a(652215);
a.d(
    t,
    {},
    {
        $D: function () {
            r.default.track(s.HAw.CHECKPOINT_2026_COMPLETED, {
                step_name: n.A.getStepName(),
                ...n.A.getAnalyticsProperties(),
            });
        },
        GM: function (e) {
            r.default.track(s.HAw.CHECKPOINT_2026_CARD_SAVE_CLICKED, { checkpoint_card_type: e });
        },
        Jt: function (e, t) {
            r.default.track(s.HAw.CHECKPOINT_2026_CARD_CLICKED, {
                other_user_id: e,
                ...(0, i.dI)(t),
                ...(0, i.H$)(t?.guild_id),
            });
        },
        Pe: function (e) {
            r.default.track(s.HAw.CHECKPOINT_2026_CARD_SHARED, {
                checkpoint_card_type: e,
                step_name: n.A.getStepName(),
                ...n.A.getAnalyticsProperties(),
            });
        },
        S5: function (e) {
            r.default.track(s.HAw.CHECKPOINT_2026_SIDEKICK_MESSAGE_SENT, {
                other_user_id: e,
                ...n.A.getAnalyticsProperties(),
            });
        },
        TH: function (e) {
            r.default.track(s.HAw.CHECKPOINT_2026_GIFT_CTA_CLICKED, {
                other_user_id: e,
                step_name: n.A.getStepName(),
                ...n.A.getAnalyticsProperties(),
            });
        },
        d3: function (e) {
            r.default.track(s.HAw.CHECKPOINT_2026_MUTE_TOGGLED, {
                step_name: n.A.getStepName(),
                is_muted: e,
                ...n.A.getAnalyticsProperties(),
            });
        },
        dw: function (e, t, a, i) {
            r.default.track(s.HAw.CHECKPOINT_2026_CHARACTER_CHOICE_SELECTED, {
                trait_type: e,
                option_id: t,
                option_lock_status: a,
                option_rarity: i,
                step_name: n.A.getStepName(),
                ...n.A.getAnalyticsProperties(),
            });
        },
        i: function (e) {
            r.default.track(s.HAw.CHECKPOINT_2026_CLOSED, { step_name: e, ...n.A.getAnalyticsProperties() });
        },
        if: function (e) {
            r.default.track(s.HAw.CHECKPOINT_2026_STEP_VIEWED, { step_name: e, ...n.A.getAnalyticsProperties() });
        },
        lw: function (e) {
            r.default.track(s.HAw.CHECKPOINT_2026_STARTED, { source: e, ...n.A.getAnalyticsProperties() });
        },
        p3: function () {
            r.default.track(s.HAw.CHECKPOINT_2026_CHARACTER_SAVE_CLICKED);
        },
    },
);
