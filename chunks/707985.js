n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    channel: t,
                    canChat: n,
                    renderReactions: i,
                    canAddNewReactions: l,
                    isLurking: a,
                    communicationDisabled: r,
                    isActiveChannelOrUnarchivableThread: o,
                    isAutomodQuarantined: s,
                } = e,
                c = t.isPrivate(),
                d = t.isSystemDM(),
                u = t.isMediaThread(),
                m = (!0 === l || c) && !d && o && !u,
                p = (n || c) && o && !u;
            return {
                disableReactionReads: !i,
                disableReactionCreates: a || !p || !m,
                disableReactionUpdates: d || a || !p || !0 === r || !0 === s,
            };
        },
    },
);
