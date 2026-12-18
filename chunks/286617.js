var i = n(981616);
n.d(
    t,
    {},
    {
        A: function (e, t, n, r) {
            let a = e.hasConnectedAccount(),
                s = (0, i.d3)(e),
                l = e.getTrack(),
                o = e.getSyncingWith(),
                d = e.getActivity(),
                u = l?.id ?? d?.sync_id ?? e.getLastPlayedTrackId(),
                c = n.id === t.getId(),
                _ = a && !s,
                E = null != u && u === r?.sync_id,
                f = d?.party != null && r?.party?.id === d.party.id,
                A = o?.userId != null && o?.userId === n.id;
            return {
                user: n,
                activity: r,
                hasSpotifyAccount: a,
                canPlaySpotify: s,
                notPlayable: _,
                syncingWithParty: f,
                syncingWithUser: A,
                isCurrentUser: c,
                currentUserTrackId: u,
                playingSameTrack: E,
                playDisabled: c || _ || E,
                syncDisabled: c || A || f,
            };
        },
    },
);
