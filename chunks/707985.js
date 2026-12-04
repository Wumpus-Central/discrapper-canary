n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    channel: t,
                    canChat: n,
                    renderReactions: i,
                    canAddNewReactions: o,
                    isLurking: l,
                    communicationDisabled: r,
                    isActiveChannelOrUnarchivableThread: a,
                    isAutomodQuarantined: s,
                } = e,
                c = t.isPrivate(),
                u = t.isSystemDM(),
                d = t.isMediaThread(),
                m = (!0 === o || c) && !u && a && !d,
                g = (n || c) && a && !d;
            return {
                disableReactionReads: !i,
                disableReactionCreates: l || !g || !m,
                disableReactionUpdates: u || l || !g || !0 === r || !0 === s,
            };
        },
    },
);
