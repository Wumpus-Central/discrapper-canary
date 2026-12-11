var i = n(129230),
    r = n(981616),
    a = n(272984),
    s = n(652215);
let l = [a.Qp.USER_ACTIVITY_SYNC, a.Qp.EMBED_SYNC];
n.d(
    t,
    {},
    {
        A: function (e, t, n, a) {
            i.default.track(s.HAw.SPOTIFY_BUTTON_CLICKED, {
                type: e,
                source: a,
                is_premium: (0, r.mD)(),
                party_id: l.includes(e) && n?.party != null ? n.party.id : null,
                other_user_id: t.id,
            });
        },
    },
);
